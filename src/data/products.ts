import type { Localized } from '../core/types/index.ts'

export interface Product {
  id: string
  name: Localized
  /** The pack size. "1 kg" marks goods sold by weight. */
  pack: Localized
  /** Regular price in tetri, without Wolt discounts. */
  price: number
  /** Height on the shelf: 1 is a 1.5 l bottle. */
  scale: number
}

export interface Department {
  id: string
  name: Localized
  products: Array<Product>
  /** Blurred until the visitor confirms being 18 or older. */
  isAdultOnly?: boolean
}

const g = (amount: number): Localized => ({ ka: `${amount} გ`, en: `${amount} g` })
const l = (amount: string): Localized => ({ ka: `${amount} ლ`, en: `${amount} l` })
const KG: Localized = { ka: '1 კგ', en: '1 kg' }

const item = (id: string, ka: string, en: string, pack: Localized, price: number, scale: number): Product => ({ id, name: { ka, en }, pack, price, scale })

/** Real goods from the Belmart shelf on Wolt, December 2026. Pictures: public/products/{id}.webp. */
export const departments: Array<Department> = [
  {
    id: 'dairy',
    name: { ka: 'რძის ნაწარმი', en: 'Dairy' },
    products: [
      item('milk', 'რძე „მინსკური მარკა“ 2.5%', 'Minskaya Marka milk 2.5%', l('1'), 420, 0.84),
      item('sour-cream', 'არაჟანი „სლავური ტრადიციები“ 15%', 'Slavyanskie Traditsii sour cream 15%', g(380), 520, 0.5),
      item('curd', 'ხაჭო „მინსკური მარკა“ 9%', 'Minskaya Marka curd 9%', g(350), 780, 0.62),
      item('ryazhenka', 'რიაჟენკა „ბელაქტი“ 4%', 'Bellakt ryazhenka 4%', g(380), 300, 0.6),
      item('butter', 'კარაქი „მინსკური მარკა“ 82.5%', 'Minskaya Marka butter 82.5%', g(180), 660, 0.4),
      item('condensed', 'შესქელებული რძე „როგაჩევი“', 'Rogachev condensed milk', g(380), 540, 0.46)
    ]
  },
  {
    id: 'cheese',
    name: { ka: 'ყველი', en: 'Cheese' },
    products: [
      item('reggianito', 'ყველი „რეჯანიტო“ 45%', 'Reggianito cheese 45%', KG, 4800, 0.66),
      item('gouda-round', 'გაუდა „1M“ 45%, მრგვალი', '1M gouda 45%, round', KG, 3600, 0.6),
      item('gouda-nigella', 'გაუდა „ნოვდარი“ კალინჯით', 'Novdari gouda with nigella seed', KG, 3500, 0.4),
      item('maasdam', 'მააზდამი „ნოვდარი“ 45%', 'Novdari maasdam 45%', KG, 3900, 0.68),
      item('brynza', 'ბრინზა „არისტეი“ 45%', 'Aristei brynza in brine 45%', g(250), 790, 0.36)
    ]
  },
  {
    id: 'meat',
    name: { ka: 'ხორცი', en: 'Meat' },
    products: [
      item('sausage-brest', 'ძეხვი მოხარშული, ბრესტული', 'Brest cooked sausage', g(500), 1350, 0.76),
      item('frankfurters', 'სოსისი სამი ყველით', 'Frankfurters with three cheeses', KG, 2500, 0.7),
      item('sausage-cream', 'ძეხვი მოხარშული ნაღებით', 'Cooked sausage with cream', g(500), 1280, 0.76),
      item('bites-beef', 'ხორცის ბალიშები საქონლის ხორცით', 'Beef dumpling pillows', g(430), 790, 0.62),
      item('pate', 'პაშტეტი „პრო-ცილა“ ფორთოხლით', 'Pro-Belok pâté with orange', g(150), 1320, 0.36)
    ]
  },
  {
    id: 'fish',
    name: { ka: 'თევზი', en: 'Fish' },
    products: [
      item('trout-smoked', 'კალმახი „მერიდიანი“, შებოლილი', 'Meridian smoked trout, sliced', g(120), 2350, 0.66),
      item('herring-matie', 'ქაშაყის ფილე „მატიე“ ზეთში', 'Matie herring fillet in oil', g(480), 1250, 0.38),
      item('trout-fillet', 'კალმახის ფილე „მერიდიანი“', 'Meridian trout fillet', g(150), 1950, 0.7),
      item('herring-wine', 'ქაშაყი „მერიდიანი“ წითელ ღვინოში', 'Meridian herring in red wine', g(115), 490, 0.3)
    ]
  },
  {
    id: 'bread',
    name: { ka: 'პური', en: 'Bread' },
    products: [
      item('bread-rye', 'ჭვავის პური „სუდარ“', 'Sudar rye bread with grains', g(400), 460, 0.72),
      item('crispbread-cranberry', 'ხრაშუნა პური Dr.Körner შტოშით', 'Dr.Körner cranberry crispbread', g(100), 495, 0.54),
      item('bread-sunflower', 'პური მზესუმზირით', 'Bread with sunflower seeds', g(400), 490, 0.74),
      item('bread-borodino', 'პური „ბოროდინული“', 'Borodinsky bread', g(400), 350, 0.34),
      item('crispbread-rye', 'ჭვავის ხრაშუნა პური „პოლოცკიე“', 'Polotskie rye crispbread', g(80), 180, 0.52)
    ]
  },
  {
    id: 'sweets',
    name: { ka: 'ტკბილეული', en: 'Sweets' },
    products: [
      item('belarusochka-strawberry', 'კანფეტი „ბელარუსოჩკა“, ხენდრო', 'Belarusachka strawberry chocolates', g(290), 1200, 0.68),
      item('syrok', 'სიროკი „ტიმოშა“ ჟოლოთი', 'Timosha raspberry syrok', g(65), 290, 0.24),
      item('zefir', 'ზეფირი „კრასნი პიშევიკ“ ვანილით', 'Krasny Pishchevik vanilla zefir', g(250), 430, 0.56),
      item('truffle', 'ტრიუფელი BUCHERON მთლიანი თხილით', 'Bucheron truffles with hazelnut', g(130), 950, 0.6),
      item('candy-apricot', 'კურაგა შოკოლადში', 'Dried apricots in chocolate', KG, 5200, 0.24),
      item('belarusochka-blueberry', 'კანფეტი „ბელარუსოჩკა“, მოცვი', 'Belarusachka blueberry chocolates', g(290), 1200, 0.68)
    ]
  },
  {
    id: 'pantry',
    name: { ka: 'თაფლი და ჩაი', en: 'Honey and tea' },
    products: [
      item('tea-rose', 'ჩაი LANCASTER ბერგამოტითა და ვარდით', 'Lancaster black tea, bergamot and rose', g(75), 1800, 0.44),
      item('honey-propolis', 'თაფლი „მედოვი შლიახ“ პროპოლისით', 'Medovy Shlyakh honey with propolis', g(350), 1490, 0.52),
      item('peanut-paste', 'არაქისის პასტა DopDrops', 'DopDrops peanut paste', g(500), 1250, 0.5),
      item('honey-raspberry', 'თაფლი „მედოვი შლიახ“ ჟოლოთი', 'Medovy Shlyakh raspberry honey', g(200), 1190, 0.44),
      item('tea-mango', 'ჩაი LANCASTER მანგოთი', 'Lancaster black tea with mango', g(75), 1800, 0.44)
    ]
  },
  {
    id: 'drinks',
    name: { ka: 'სასმელი და ნაყინი', en: 'Drinks and ice cream' },
    products: [
      item('kvass', 'ბურახი „კვასოვარი“', 'Kvasovar kvass', l('1.5'), 490, 1),
      item('juice-cranberry', 'წვენი წითელი მოცვით და ჟოლოთი', 'Lingonberry and raspberry juice', l('1'), 595, 0.86),
      item('icecream-leva', 'ნაყინი „ლიოვა იზ მოგილიოვა“', 'Lyova iz Mogilyova ice cream', g(60), 240, 0.44),
      item('nemoloko-coconut', 'ქოქოსის სასმელი Nemoloko', 'Nemoloko coconut drink', l('1'), 850, 0.86),
      item('icecream-carmella', 'ნაყინი Carmella კარამელით', 'Carmella caramel ice cream', g(70), 320, 0.26),
      item('juice-apricot', 'წვენი ვაშლით და გარგარით', 'Apple and apricot juice', l('1'), 490, 0.86)
    ]
  },
  {
    id: 'alcohol',
    name: { ka: 'ალკოჰოლი', en: 'Alcohol' },
    isAdultOnly: true,
    products: [
      item('balsam-narach', 'ბალზამი „ნარაჩანკი“', 'Narachanski balsam', l('0.5'), 2100, 0.76),
      item('gin-tumany', 'ჯინი „ტუმანი“', 'Tumany gin', l('0.5'), 1890, 0.88),
      item('bitter-konoplyanka', 'ნაყენი „კონოპლიანკა“ შტოშით', 'Konoplyanka cranberry bitter', l('0.5'), 1890, 0.74),
      item('beer-lidskae', 'ლუდი „ლიდსკოე“ პილსნერი', 'Lidskae pilsner', l('1.5'), 780, 1),
      item('bitter-belovezh', 'ნაყენი მწარე „ბელოვეჟსკაია“', 'Belovezhskaya bitter', l('0.5'), 1980, 0.86),
      item('balsam-zelkin', 'ბალზამი Dr. Zelkin', 'Dr. Zelkin balsam', l('0.5'), 2250, 0.82)
    ]
  }
]

export const products = departments.flatMap(department => department.products)

export const getProduct = (id: string) => products.find(product => product.id === id)
