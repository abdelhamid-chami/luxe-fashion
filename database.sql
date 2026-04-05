-- ============================================================
-- LUXE · Single executable script
-- Paste in Supabase SQL Editor → Run
-- Works on both fresh and existing databases
-- ============================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "unaccent";

-- ── Shared trigger function ──────────────────────────────────
CREATE OR REPLACE FUNCTION touch_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$;


-- ════════════════════════════════════════════════════════════
-- PRODUCTS
-- ════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS public.products (
  id               SERIAL PRIMARY KEY,
  name             TEXT    NOT NULL,
  subtitle         TEXT    NOT NULL DEFAULT '',
  description      TEXT,
  price            TEXT    NOT NULL,
  image            TEXT    NOT NULL DEFAULT '',
  tag              TEXT,
  colors           TEXT[]  DEFAULT '{}',
  category         TEXT    NOT NULL DEFAULT 'femme',
  is_new           BOOLEAN DEFAULT false,
  is_on_sale       BOOLEAN DEFAULT false,
  stock            INTEGER DEFAULT 10,
  created_at       TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.products ADD COLUMN IF NOT EXISTS old_price        TEXT;
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS promo_price      TEXT;
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS promo_percentage INTEGER     DEFAULT 0;
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS images           TEXT[]      DEFAULT '{}';
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS sizes            TEXT[]      DEFAULT '{"XS","S","M","L","XL","XXL"}';
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS is_featured      BOOLEAN     DEFAULT false;
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS sku              TEXT;
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS weight_grams     INTEGER;
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS updated_at       TIMESTAMPTZ DEFAULT NOW();

ALTER TABLE public.products DROP CONSTRAINT IF EXISTS products_category_check;
ALTER TABLE public.products ADD  CONSTRAINT products_category_check
  CHECK (category IN ('femme','homme','accessoires','maison','enfants','nouveautes'));

DROP TRIGGER IF EXISTS products_updated_at ON public.products;
CREATE TRIGGER products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION touch_updated_at();


-- ════════════════════════════════════════════════════════════
-- CLIENTS
-- ════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS public.clients (
  id           UUID          DEFAULT uuid_generate_v4() PRIMARY KEY,
  full_name    TEXT          NOT NULL,
  email        TEXT          UNIQUE,
  phone        TEXT          NOT NULL,
  city         TEXT          NOT NULL,
  address      TEXT,
  wilaya       TEXT,
  zip_code     TEXT,
  notes        TEXT,
  total_orders INTEGER       DEFAULT 0,
  total_spent  NUMERIC(12,2) DEFAULT 0,
  is_vip       BOOLEAN       DEFAULT false,
  is_blocked   BOOLEAN       DEFAULT false,
  source       TEXT          DEFAULT 'checkout',
  created_at   TIMESTAMPTZ   DEFAULT NOW(),
  updated_at   TIMESTAMPTZ   DEFAULT NOW()
);

DROP TRIGGER IF EXISTS clients_updated_at ON public.clients;
CREATE TRIGGER clients_updated_at
  BEFORE UPDATE ON public.clients
  FOR EACH ROW EXECUTE FUNCTION touch_updated_at();


-- ════════════════════════════════════════════════════════════
-- ORDERS
-- ════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS public.orders (
  id            UUID          DEFAULT uuid_generate_v4() PRIMARY KEY,
  customer_name TEXT          NOT NULL,
  phone         TEXT          NOT NULL,
  city          TEXT          NOT NULL,
  address       TEXT          NOT NULL,
  product_name  TEXT,
  color         TEXT,
  size          TEXT,
  total_amount  NUMERIC(10,2) DEFAULT 0,
  status        TEXT          DEFAULT 'En attente',
  created_at    TIMESTAMPTZ   DEFAULT NOW()
);

ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS order_number   TEXT        UNIQUE;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS client_id      UUID        REFERENCES public.clients(id) ON DELETE SET NULL;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS email          TEXT;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS wilaya         TEXT;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS zip_code       TEXT;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS subtotal       NUMERIC(10,2) DEFAULT 0;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS shipping_cost  NUMERIC(10,2) DEFAULT 0;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS discount       NUMERIC(10,2) DEFAULT 0;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS payment_method TEXT        DEFAULT 'cash_on_delivery';
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS payment_status TEXT        DEFAULT 'unpaid';
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS tracking_code  TEXT;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS carrier        TEXT;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS notes          TEXT;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS admin_notes    TEXT;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS updated_at     TIMESTAMPTZ DEFAULT NOW();

ALTER TABLE public.orders DROP CONSTRAINT IF EXISTS orders_status_check;
ALTER TABLE public.orders ADD  CONSTRAINT orders_status_check
  CHECK (status IN ('En attente','Confirmé','Expédié','Livré','Annulé','Remboursé'));

ALTER TABLE public.orders DROP CONSTRAINT IF EXISTS orders_payment_status_check;
ALTER TABLE public.orders ADD  CONSTRAINT orders_payment_status_check
  CHECK (payment_status IN ('unpaid','paid','refunded'));

DROP TRIGGER IF EXISTS orders_updated_at ON public.orders;
CREATE TRIGGER orders_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION touch_updated_at();

CREATE SEQUENCE IF NOT EXISTS order_number_seq START 1;

CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  IF NEW.order_number IS NULL THEN
    NEW.order_number := 'LX-' || TO_CHAR(NOW(),'YYYY') ||
      LPAD(NEXTVAL('order_number_seq')::TEXT, 4, '0');
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS orders_order_number ON public.orders;
CREATE TRIGGER orders_order_number
  BEFORE INSERT ON public.orders
  FOR EACH ROW EXECUTE FUNCTION generate_order_number();


-- ════════════════════════════════════════════════════════════
-- ORDER ITEMS
-- ════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS public.order_items (
  id            SERIAL        PRIMARY KEY,
  order_id      UUID          NOT NULL REFERENCES public.orders(id)   ON DELETE CASCADE,
  product_id    INTEGER       REFERENCES public.products(id) ON DELETE SET NULL,
  product_name  TEXT          NOT NULL,
  product_image TEXT,
  color         TEXT,
  size          TEXT,
  unit_price    NUMERIC(10,2) NOT NULL,
  quantity      INTEGER       NOT NULL DEFAULT 1,
  line_total    NUMERIC(10,2) GENERATED ALWAYS AS (unit_price * quantity) STORED
);


-- ════════════════════════════════════════════════════════════
-- WISHLISTS
-- ════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS public.wishlists (
  id         SERIAL      PRIMARY KEY,
  session_id TEXT        NOT NULL,
  product_id INTEGER     NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  added_at   TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (session_id, product_id)
);


-- ════════════════════════════════════════════════════════════
-- REVIEWS
-- ════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS public.reviews (
  id          SERIAL      PRIMARY KEY,
  product_id  INTEGER     NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  client_id   UUID        REFERENCES public.clients(id) ON DELETE SET NULL,
  author_name TEXT        NOT NULL,
  rating      SMALLINT    NOT NULL CHECK (rating BETWEEN 1 AND 5),
  body        TEXT,
  is_verified BOOLEAN     DEFAULT false,
  is_approved BOOLEAN     DEFAULT false,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE OR REPLACE VIEW public.product_ratings AS
SELECT product_id,
       ROUND(AVG(rating),1) AS avg_rating,
       COUNT(*)             AS review_count
FROM   public.reviews
WHERE  is_approved = true
GROUP  BY product_id;


-- ════════════════════════════════════════════════════════════
-- PROMO CODES
-- ════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS public.promo_codes (
  id             SERIAL        PRIMARY KEY,
  code           TEXT          NOT NULL UNIQUE,
  discount_type  TEXT          NOT NULL DEFAULT 'percent',
  discount_value NUMERIC(10,2) NOT NULL,
  min_order      NUMERIC(10,2) DEFAULT 0,
  max_uses       INTEGER,
  used_count     INTEGER       DEFAULT 0,
  valid_from     TIMESTAMPTZ   DEFAULT NOW(),
  valid_until    TIMESTAMPTZ,
  is_active      BOOLEAN       DEFAULT true,
  created_at     TIMESTAMPTZ   DEFAULT NOW()
);


-- ════════════════════════════════════════════════════════════
-- SHIPPING ZONES
-- ════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS public.shipping_zones (
  id         SERIAL        PRIMARY KEY,
  city       TEXT          NOT NULL UNIQUE,
  wilaya     TEXT,
  price      NUMERIC(10,2) NOT NULL DEFAULT 40,
  delay_days TEXT          DEFAULT '2-4 jours',
  is_active  BOOLEAN       DEFAULT true
);


-- ════════════════════════════════════════════════════════════
-- NOTIFICATIONS
-- ════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS public.notifications (
  id         SERIAL      PRIMARY KEY,
  type       TEXT        NOT NULL,
  title      TEXT        NOT NULL,
  body       TEXT,
  is_read    BOOLEAN     DEFAULT false,
  ref_id     TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE OR REPLACE FUNCTION notify_new_order()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  INSERT INTO public.notifications (type, title, body, ref_id)
  VALUES (
    'new_order',
    'Nouvelle commande — ' || COALESCE(NEW.order_number,'—'),
    NEW.customer_name || ' · ' || NEW.city || ' · ' || NEW.total_amount || ' DH',
    NEW.id::TEXT
  );
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS orders_notify ON public.orders;
CREATE TRIGGER orders_notify
  AFTER INSERT ON public.orders
  FOR EACH ROW EXECUTE FUNCTION notify_new_order();

CREATE OR REPLACE FUNCTION notify_low_stock()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  IF NEW.stock <= 3 AND OLD.stock > 3 THEN
    INSERT INTO public.notifications (type, title, body, ref_id)
    VALUES ('low_stock','Stock faible — '||NEW.name,'Il reste '||NEW.stock||' unité(s).',NEW.id::TEXT);
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS products_low_stock ON public.products;
CREATE TRIGGER products_low_stock
  AFTER UPDATE OF stock ON public.products
  FOR EACH ROW EXECUTE FUNCTION notify_low_stock();


-- ════════════════════════════════════════════════════════════
-- CLIENT STATS AUTO-SYNC
-- ════════════════════════════════════════════════════════════
CREATE OR REPLACE FUNCTION sync_client_stats()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  IF NEW.client_id IS NOT NULL THEN
    UPDATE public.clients SET
      total_orders = (SELECT COUNT(*) FROM public.orders
                      WHERE client_id = NEW.client_id AND status != 'Annulé'),
      total_spent  = (SELECT COALESCE(SUM(total_amount),0) FROM public.orders
                      WHERE client_id = NEW.client_id AND status != 'Annulé'),
      updated_at   = NOW()
    WHERE id = NEW.client_id;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS orders_sync_client ON public.orders;
CREATE TRIGGER orders_sync_client
  AFTER INSERT OR UPDATE OF status, total_amount ON public.orders
  FOR EACH ROW EXECUTE FUNCTION sync_client_stats();


-- ════════════════════════════════════════════════════════════
-- ROW LEVEL SECURITY
-- ════════════════════════════════════════════════════════════
ALTER TABLE public.products       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clients        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders         ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wishlists      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.promo_codes    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shipping_zones ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications  ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "p_sel"  ON public.products;       CREATE POLICY "p_sel"  ON public.products       FOR SELECT USING (true);
DROP POLICY IF EXISTS "p_all"  ON public.products;       CREATE POLICY "p_all"  ON public.products       FOR ALL    USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "cl_all" ON public.clients;        CREATE POLICY "cl_all" ON public.clients        FOR ALL    USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "o_all"  ON public.orders;         CREATE POLICY "o_all"  ON public.orders         FOR ALL    USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "oi_all" ON public.order_items;    CREATE POLICY "oi_all" ON public.order_items    FOR ALL    USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "w_all"  ON public.wishlists;      CREATE POLICY "w_all"  ON public.wishlists      FOR ALL    USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "r_sel"  ON public.reviews;        CREATE POLICY "r_sel"  ON public.reviews        FOR SELECT USING (is_approved = true);
DROP POLICY IF EXISTS "r_ins"  ON public.reviews;        CREATE POLICY "r_ins"  ON public.reviews        FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "r_all"  ON public.reviews;        CREATE POLICY "r_all"  ON public.reviews        FOR ALL    USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "pc_sel" ON public.promo_codes;    CREATE POLICY "pc_sel" ON public.promo_codes    FOR SELECT USING (is_active = true);
DROP POLICY IF EXISTS "pc_all" ON public.promo_codes;    CREATE POLICY "pc_all" ON public.promo_codes    FOR ALL    USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "sz_sel" ON public.shipping_zones; CREATE POLICY "sz_sel" ON public.shipping_zones FOR SELECT USING (is_active = true);
DROP POLICY IF EXISTS "sz_all" ON public.shipping_zones; CREATE POLICY "sz_all" ON public.shipping_zones FOR ALL    USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "n_all"  ON public.notifications;  CREATE POLICY "n_all"  ON public.notifications  FOR ALL    USING (true) WITH CHECK (true);


-- ════════════════════════════════════════════════════════════
-- STORAGE
-- ════════════════════════════════════════════════════════════
INSERT INTO storage.buckets (id, name, public)
VALUES ('product-images','product-images',true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "si_read" ON storage.objects; CREATE POLICY "si_read" ON storage.objects FOR SELECT USING (bucket_id = 'product-images');
DROP POLICY IF EXISTS "si_ins"  ON storage.objects; CREATE POLICY "si_ins"  ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'product-images');
DROP POLICY IF EXISTS "si_del"  ON storage.objects; CREATE POLICY "si_del"  ON storage.objects FOR DELETE USING (bucket_id = 'product-images');


-- ════════════════════════════════════════════════════════════
-- SEED  (only inserts when the table is empty)
-- ════════════════════════════════════════════════════════════

-- Products
INSERT INTO public.products
  (name, subtitle, description, price, old_price, promo_price, promo_percentage,
   image, category, is_new, is_on_sale, tag, colors, sizes, stock, is_featured)
SELECT name, subtitle, description, price, old_price, promo_price, promo_percentage,
       image, category, is_new, is_on_sale, tag, colors, sizes, stock, is_featured
FROM (VALUES
  ('Manteau Cachemire Ceinturé','Collection Hiver',         'Manteau en pur cachemire, coupe structurée, ceinture intégrée en cuir.',
   '1 250',null,   null,   0::int, '/images/product-coat.png',   'femme',       true, false,null,      ARRAY['Beige','Noir','Camel'],            ARRAY['XS','S','M','L','XL'],  12,true),
  ('Veste Col Officier',        'Inspiration traditionnelle','Veste en laine bouillie, col officier brodé, boutons dorés.',
   '980',  null,   null,   0::int, '/images/product-blazer.png', 'homme',       false,false,null,      ARRAY['Noir','Camel'],                   ARRAY['S','M','L','XL','XXL'], 5, false),
  ('Caftan Moderne Crêpe',      'Édition Limitée Mariage',  'Caftan contemporain en crêpe satiné, broderies artisanales sur col.',
   '3 200','3 200','2 560',20::int,'/images/product-dress.png',  'femme',       true, true, '-20%',    ARRAY['Ivoire','Bordeaux','Bleu Marine'], ARRAY['XS','S','M','L'],       8, true),
  ('Sac Structuré Cuir',        'Artisanat Fès',            'Sac à main en cuir pleine fleur tannage végétal, finitions dorées.',
   '2 100',null,   null,   0::int, '/images/product-bag.png',    'accessoires', false,false,'Exclusif',ARRAY['Camel','Noir','Bordeaux'],         ARRAY['TU'],                   3, true),
  ('Pantalon Droit Lin',        'Été Marocain',             'Pantalon coupe droite en lin lavé, taille élastiquée, poches plaquées.',
   '650',  '650',  '553',  15::int,'/images/product-pants.png',  'homme',       true, true, '-15%',    ARRAY['Beige','Blanc','Kaki'],            ARRAY['S','M','L','XL','XXL'], 18,false)
) AS v(name,subtitle,description,price,old_price,promo_price,promo_percentage,image,category,is_new,is_on_sale,tag,colors,sizes,stock,is_featured)
WHERE NOT EXISTS (SELECT 1 FROM public.products LIMIT 1);

-- Shipping zones
INSERT INTO public.shipping_zones (city, wilaya, price, delay_days) VALUES
  ('Casablanca', 'Grand Casablanca-Settat',    30, '1-2 jours'),
  ('Rabat',      'Rabat-Salé-Kénitra',         35, '1-2 jours'),
  ('Marrakech',  'Marrakech-Safi',             40, '2-3 jours'),
  ('Fès',        'Fès-Meknès',                 40, '2-3 jours'),
  ('Tanger',     'Tanger-Tétouan-Al Hoceima',  45, '2-3 jours'),
  ('Agadir',     'Souss-Massa',                45, '2-4 jours'),
  ('Oujda',      'Oriental',                   50, '3-4 jours'),
  ('Meknès',     'Fès-Meknès',                 40, '2-3 jours'),
  ('Tétouan',    'Tanger-Tétouan-Al Hoceima',  45, '2-3 jours'),
  ('El Jadida',  'Casablanca-Settat',           40, '2-3 jours'),
  ('Safi',       'Marrakech-Safi',             45, '2-4 jours'),
  ('Béni Mellal','Béni Mellal-Khénifra',       45, '2-4 jours'),
  ('Nador',      'Oriental',                   55, '3-5 jours'),
  ('Kénitra',    'Rabat-Salé-Kénitra',         35, '2-3 jours'),
  ('Autre',      null,                         60, '3-5 jours')
ON CONFLICT (city) DO NOTHING;

-- Promo codes
INSERT INTO public.promo_codes (code, discount_type, discount_value, min_order, max_uses, valid_until) VALUES
  ('LUXE10',    'percent', 10,  500,  null, NOW() + INTERVAL '6 months'),
  ('BIENVENUE', 'fixed',   100, 800,  500,  NOW() + INTERVAL '3 months'),
  ('ETE2026',   'percent', 20,  1500, 200,  '2026-09-01')
ON CONFLICT (code) DO NOTHING;

-- Sample clients
INSERT INTO public.clients (full_name, phone, email, city, wilaya, address, total_orders, total_spent, is_vip)
SELECT full_name, phone, email, city, wilaya, address, total_orders, total_spent, is_vip
FROM (VALUES
  ('Aida Berrada',    '0612345678','aida.berrada@gmail.com',  'Casablanca','Grand Casablanca-Settat',   '12 Rue Hassan II, Maarif',        3,4480.00::numeric,true),
  ('Youssef Alaoui',  '0698765432','y.alaoui@outlook.com',    'Rabat',     'Rabat-Salé-Kénitra',        '4 Bd Mohammed V, Agdal',          1,2100.00::numeric,false),
  ('Lina Tazi',       '0755443322',null,                      'Marrakech', 'Marrakech-Safi',            '8 Derb Sidi Bouamar, Médina',     1,3200.00::numeric,true),
  ('Mehdi Fassi',     '0611223344','mehdi.fassi@gmail.com',   'Tanger',    'Tanger-Tétouan-Al Hoceima', '22 Av. d''Espagne, Centre-Ville', 2,1740.00::numeric,false),
  ('Sara El Idrissi', '0677889900','sara.elidrissi@gmail.com','Agadir',    'Souss-Massa',               '5 Rue des Orangers, Talborjt',    1,0::numeric,      false)
) AS v(full_name,phone,email,city,wilaya,address,total_orders,total_spent,is_vip)
WHERE NOT EXISTS (SELECT 1 FROM public.clients LIMIT 1);

-- Sample orders
INSERT INTO public.orders
  (client_id,customer_name,phone,city,address,product_name,color,size,
   subtotal,shipping_cost,total_amount,status,payment_method,created_at)
SELECT
  c.id, c.full_name, c.phone, c.city, c.address,
  v.product_name, v.color, v.size,
  v.subtotal, v.shipping, v.subtotal + v.shipping,
  v.status, 'cash_on_delivery', v.ts
FROM (VALUES
  ('Aida Berrada',   'Manteau Cachemire Ceinturé','Noir',  'M', 1250.00::numeric,30.00::numeric,'Confirmé',  (NOW()-INTERVAL '1 day')::timestamptz),
  ('Youssef Alaoui', 'Sac Structuré Cuir',        'Camel','TU',2100.00::numeric,35.00::numeric,'Expédié',   (NOW()-INTERVAL '2 days')::timestamptz),
  ('Lina Tazi',      'Caftan Moderne Crêpe',       'Ivoire','S',2560.00::numeric,40.00::numeric,'En attente',(NOW()-INTERVAL '3 hours')::timestamptz),
  ('Mehdi Fassi',    'Veste Col Officier',         'Noir',  'L',980.00::numeric, 45.00::numeric,'Livré',     (NOW()-INTERVAL '5 days')::timestamptz),
  ('Sara El Idrissi','Pantalon Droit Lin',         'Beige', 'M',553.00::numeric, 45.00::numeric,'Annulé',    (NOW()-INTERVAL '4 days')::timestamptz)
) AS v(client_name,product_name,color,size,subtotal,shipping,status,ts)
JOIN public.clients c ON c.full_name = v.client_name
WHERE NOT EXISTS (SELECT 1 FROM public.orders LIMIT 1);
