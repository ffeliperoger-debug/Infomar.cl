import {
  Accessibility, Anchor, AppWindow, Apple, Baby, Bath, BedDouble, BedSingle, Bike, Blocks,
  BookOpen, Brain, BrickWall, Briefcase, Bug, Building, Building2, Bus, Cake, Calculator,
  Camera, Car, CarFront, CarTaxiFront, ChefHat, CircleDot, Coffee, Compass, Croissant, Dog,
  DraftingCompass, Droplets, Dumbbell, FileSignature, Fish, Flame, Flower2, Gift, Glasses, Goal,
  GraduationCap, Grid2x2, Hammer, Hand, Handshake, HardHat, Headphones, Heart, HeartHandshake,
  HeartPulse, House, KeyRound, Languages, Laptop, Layers, Luggage, Map, MapPinned, Mountain,
  Music, Package, PaintBucket, PaintRoller, Palette, PartyPopper, PawPrint, PenTool, Pill,
  Plane, Presentation, Printer, Refrigerator, Ruler, Sandwich, Scale, School, Scissors, Ship,
  Shirt, ShoppingBasket, ShoppingCart, Shovel, Smartphone, Smile, Snowflake, Sofa, Sparkles,
  SprayCan, Sprout, Sun, Tent, TestTube, TreePine, Trophy, Truck, Users, UtensilsCrossed,
  Wallet, Warehouse, WashingMachine, Waves, Wrench, Zap,
  type LucideIcon,
} from "lucide-react";

interface Example {
  /** Logo inventado: un dibujo del rubro, sin nombre de negocio. */
  icon: LucideIcon;
  color: string;
  /** Fotos de uso libre de Unsplash. */
  photos: string[];
}

/** Muestra de cada servicio mientras no tiene un negocio publicado. */
export const examples: Record<string, Example> = {
  // salud
  "Farmacias": { icon: Pill, color: "from-rose-500 to-red-700", photos: ["1576602976047-174e57a47881", "1642055514517-7b52288890ec", "1580281657527-47f249e8f4df"] },
  "Clínicas privadas": { icon: Building2, color: "from-rose-500 to-red-700", photos: ["1629909614456-6b1c5c94cecc", "1519494026892-80bbd2d6fd0d", "1777269749032-d8d458ae594d"] },
  "Dentistas": { icon: Smile, color: "from-rose-500 to-red-700", photos: ["1704455306925-1401c3012117", "1704455306251-b4634215d98f", "1777331903190-341a3dd0441b"] },
  "Pediatras": { icon: Baby, color: "from-rose-500 to-red-700", photos: ["1758691462322-be12d399df01", "1676313030076-4ac0b37050fd", "1655313719493-16ebe4906441"] },
  "Matronas": { icon: HeartPulse, color: "from-rose-500 to-red-700", photos: ["1711313532327-2f47602eb6ba", "1637425622118-9ef04e721734", "1632053651899-3389100579fb"] },
  "Kinesiólogos": { icon: Accessibility, color: "from-rose-500 to-red-700", photos: ["1649751361457-01d3a696c7e6", "1706353399656-210cca727a33", "1645005512942-a17817fb7c11"] },
  "Psicólogos": { icon: Brain, color: "from-rose-500 to-red-700", photos: ["1758273241078-8eec353836be", "1714976694867-bc0e012fab70", "1714976694895-d38078c1a3c0"] },
  "Laboratorios clínicos": { icon: TestTube, color: "from-rose-500 to-red-700", photos: ["1579154341184-22069e4614d2", "1581594693702-fbdc51b2763b", "1663354876870-6282cb0a8843"] },
  "Ópticas": { icon: Glasses, color: "from-rose-500 to-red-700", photos: ["1486250944723-86bca2b15b06", "1772470461164-2b71e5d59db1", "1749183778702-bdf9e92253e6"] },
  "Veterinarias": { icon: PawPrint, color: "from-rose-500 to-red-700", photos: ["1700665537650-1bf37979aae0", "1630438994394-3deff7a591bf", "1700665537604-412e89a285c3"] },

  // transporte
  "Taxis": { icon: CarTaxiFront, color: "from-sky-600 to-blue-800", photos: ["1677844458243-f9e506d918ad", "1610886023290-6ba32b20e354", "1492666918209-d0a9ea801f2f"] },
  "Grúas": { icon: Truck, color: "from-sky-600 to-blue-800", photos: ["1742069029207-0aacf8fa4401", "1686966933735-305bd8fe0a77", "1730514784243-f0e7f09c9f50"] },
  "Fletes": { icon: Package, color: "from-sky-600 to-blue-800", photos: ["1694715669993-ea0022b470f7", "1600725935160-f67ee4f6084a", "1698917414969-feade59e3343"] },
  "Arriendo de autos": { icon: Car, color: "from-sky-600 to-blue-800", photos: ["1662577629898-484e7eb1d0d2", "1557598628-bdd7d0767917", "1710006548781-eff5670376fa"] },
  "Arriendo de furgones": { icon: Truck, color: "from-sky-600 to-blue-800", photos: ["1549194898-60fd030ecc0f", "1775048071386-8e23d45a2b92", "1671281367997-29a7e3df7d99"] },
  "Transfer aeropuerto": { icon: Bus, color: "from-sky-600 to-blue-800", photos: ["1787028331201-75a0abb8ab0e", "1617209680907-4f9b76218a4b", "1758539449328-1b4c0e8c287e"] },

  // restaurantes
  "Restaurantes": { icon: UtensilsCrossed, color: "from-orange-500 to-red-600", photos: ["1625862692743-3f57873bb37c", "1710775694428-5f6e66ae6a4c", "1762922425398-00c2c6635dc5", "1562436261-d78cc04a8dd5", "1710775694310-f6ba7ba8e4df"] },
  "Comida rápida y delivery": { icon: Sandwich, color: "from-orange-500 to-red-600", photos: ["1594212699903-ec8a3eca50f5", "1629390411759-66d56e76705c", "1593759608142-e9b18c0dbe86", "1615996001375-c7ef13294436", "1477617722074-45613a51bf6d"] },

  // cafeterias
  "Cafetería": { icon: Coffee, color: "from-amber-700 to-stone-800", photos: ["1453614512568-c4024d13c247", "1469631423273-6995642a6a40", "1521017432531-fbd92d768814", "1508766917616-d22f3f1eea14", "1464979681340-bdd28a61699e"] },
  "Pastelería": { icon: Cake, color: "from-amber-700 to-stone-800", photos: ["1773578212047-f8f2051f0ff8", "1739132124985-6c9277e268b5", "1567941723610-db0bcb4cca67", "1702770443047-22a2750a84dc", "1595144780677-6d0b5abbd089"] },
  "Panadería": { icon: Croissant, color: "from-amber-700 to-stone-800", photos: ["1568254183919-78a4f43a2877", "1711672284661-bd70e38f31b2", "1730626649586-cd12ba5f6c02", "1545890671-8e782da19ba9", "1579697096985-41fe1430e5df"] },
  "Tostaduría de café": { icon: Coffee, color: "from-amber-700 to-stone-800", photos: ["1607681034540-2c46cc71896d", "1511537190424-bbbab87ac5eb", "1537130508299-46ab547b4be3", "1525088553748-01d6e210e00b", "1561986810-4f3ba2f46ceb"] },

  // tiendas
  "Supermercados": { icon: ShoppingCart, color: "from-fuchsia-600 to-purple-800", photos: ["1578916171728-46686eac8d58", "1604719312566-8912e9227c6a", "1670684684445-a4504dca0bbc"] },
  "Surf shops": { icon: Waves, color: "from-fuchsia-600 to-purple-800", photos: ["1537519646099-335112f03225", "1586996292898-71f4036c4e07", "1621433213916-fde39d28e016"] },
  "Ferreterías": { icon: Hammer, color: "from-fuchsia-600 to-purple-800", photos: ["1585406666850-82f7532fdae3", "1692091192613-20b1c3791677", "1519520104014-df63821cb6f9"] },
  "Almacenes de barrio": { icon: ShoppingBasket, color: "from-fuchsia-600 to-purple-800", photos: ["1636057915164-0cc9d6a54975", "1764955307141-056b240923a1", "1739302750685-122e3b768b5a"] },
  "Panaderías": { icon: Croissant, color: "from-fuchsia-600 to-purple-800", photos: ["1568254183919-78a4f43a2877", "1711672284661-bd70e38f31b2", "1730626649586-cd12ba5f6c02"] },
  "Tiendas de ropa": { icon: Shirt, color: "from-fuchsia-600 to-purple-800", photos: ["1637228393246-c38a4b3d2011", "1596356453261-0d265ae2520a", "1777307224150-2d8535401a53"] },
  "Souvenirs y artesanía": { icon: Gift, color: "from-fuchsia-600 to-purple-800", photos: ["1794264102990-ddb7d08f70ea", "1761416182901-b4fae3717e70", "1774679840947-f73b5275393c"] },
  "Librerías": { icon: BookOpen, color: "from-fuchsia-600 to-purple-800", photos: ["1774070231417-4bf4d2025878", "1623771702313-39dc4f71d275", "1643250048998-7ffa83ae2c63"] },
  "Mercados locales": { icon: Apple, color: "from-fuchsia-600 to-purple-800", photos: ["1552825896-8059df63a1fb", "1552825898-09a497ef3aff", "1664112743031-4f6e87f53490"] },

  // hoteles
  "Hotel": { icon: BedDouble, color: "from-rose-500 to-pink-700", photos: ["1631049307264-da0ec9d70304", "1731336478850-6bce7235e320", "1630660664869-c9d3cc676880", "1621293954908-907159247fc8", "1540304453527-62f979142a17"] },
  "Hostal": { icon: BedSingle, color: "from-rose-500 to-pink-700", photos: ["1709805619372-40de3f158e83", "1555854877-bab0e564b8d5", "1787784543094-38d1ad52db3a", "1718711621245-9c18514277cc", "1626265774643-f1943311a86b"] },
  "Residencial": { icon: BedDouble, color: "from-rose-500 to-pink-700", photos: ["1712940806345-ea8ce290956e", "1634207521799-5616b235ac74", "1721739232538-41f8551f66c4", "1779078652926-2e390756bbb2", "1628746234641-28eb583a51b4"] },
  "Casa de huéspedes": { icon: House, color: "from-rose-500 to-pink-700", photos: ["1651344055321-d7e34751c943", "1613519627731-ab4595f7f1dc", "1621262331990-19861196e3ce", "1778603485048-40732ec80dfe", "1757023374842-b25decc08e54"] },
  "Camping": { icon: Tent, color: "from-rose-500 to-pink-700", photos: ["1631740694409-580a251e4ab8", "1562206513-6a81cfc73936", "1729183903419-78fc249ca211", "1684158870630-3c305cdd210b", "1782190508965-60d435f31985"] },
  "Glamping y domos": { icon: Tent, color: "from-rose-500 to-pink-700", photos: ["1774013710036-982f187dfe38", "1769293633424-98f906e125e4", "1783696521772-e3ba2c4ef0b5", "1777768785762-9a6ad40618ae", "1717308086506-4cbc0f4624ed"] },

  // cabanas
  "Cabañas familiares": { icon: House, color: "from-green-600 to-emerald-800", photos: ["1633830902223-727413dfad8f", "1631282715347-766ce1849088", "1703782997454-8eb0d4d94e9c", "1449158743715-0a90ebb6d2d8", "1601918774946-25832a4be0d6"] },
  "Cabañas frente al mar": { icon: Waves, color: "from-green-600 to-emerald-800", photos: ["1617715453642-648ecb782d0f", "1610532693607-61c8d3b8fded", "1616053445934-32ddcfda2dd6", "1707059080876-09cf4871ec2f", "1656476702228-d04141360a26"] },
  "Cabañas con tinaja": { icon: Bath, color: "from-green-600 to-emerald-800", photos: ["1798732875937-e4a626202ba6", "1792942375784-7f76fee3e50d", "1798732876019-27a6c116671c", "1797675595578-912fa0869234", "1798732796184-25b40a264c00"] },
  "Cabañas para parejas": { icon: Heart, color: "from-green-600 to-emerald-800", photos: ["1773423389979-b28b469967f8", "1680703008401-c5daa1789316", "1773423391716-04e278b07b1b", "1680703103847-0404fe0d0a6e", "1680703261560-11c234762abe"] },
  "Cabañas pet friendly": { icon: PawPrint, color: "from-green-600 to-emerald-800", photos: ["1619999882198-6e88694f1e3a", "1777891687369-55324d81f458", "1619999311576-76fc4e1089c6", "1668454426275-e980aa7de8ac", "1504968430878-8b4dc34be661"] },
  "Cabañas para grupos": { icon: Users, color: "from-green-600 to-emerald-800", photos: ["1782226796423-8d72656a332c", "1779587990373-638d65ee4a85", "1798664891563-7780e6f9d674", "1761319914911-71b059a655d8", "1792379864204-fffc1221d736"] },
  "Cabañas con vista": { icon: Mountain, color: "from-green-600 to-emerald-800", photos: ["1780607766505-7ca61ec61f01", "1786821964411-d4d0c5257345", "1798664891668-23d5a95317ab", "1523191339508-68905a77d5e7", "1632518741173-9c2d8e962704"] },
  "Cabañas económicas": { icon: Wallet, color: "from-green-600 to-emerald-800", photos: ["1563076430-e532c761e99b", "1537197518227-a36efeafd477", "1586711696425-561bb5fd9f81", "1607582544644-f1da2a004994", "1610486870542-70d0062d150f"] },

  // arriendo-ano
  "Casas por año": { icon: House, color: "from-cyan-600 to-blue-800", photos: ["1777613074057-7ffc98c22961", "1787672358082-6d448df4f0a9", "1777118997177-94c0c60cb2af"] },
  "Departamentos por año": { icon: Building, color: "from-cyan-600 to-blue-800", photos: ["1759691555285-74005fcf3ddf", "1612419299101-6c294dc2901d", "1665249934445-1de680641f50"] },
  "Cabañas por año": { icon: House, color: "from-cyan-600 to-blue-800", photos: ["1449158743715-0a90ebb6d2d8", "1571559014457-ecf637508bf5", "1601918774946-25832a4be0d6"] },
  "Piezas amobladas": { icon: BedSingle, color: "from-cyan-600 to-blue-800", photos: ["1560448205-4d9b3e6bb6db", "1628746234641-28eb583a51b4", "1622127922040-13cab637ee78"] },
  "Arriendo para estudiantes": { icon: GraduationCap, color: "from-cyan-600 to-blue-800", photos: ["1674162406360-df5ec5eb97e4", "1788341977051-6af565ebc960", "1769311484091-3f3dffeff5be"] },
  "Arriendo para empresas": { icon: Briefcase, color: "from-cyan-600 to-blue-800", photos: ["1556761175-4b46a572b786", "1497366811353-6870744d04b2", "1497366754035-f200968a6e72"] },
  "Propiedades disponibles": { icon: KeyRound, color: "from-cyan-600 to-blue-800", photos: ["1741156386380-0236c72eb6f9", "1585914641050-fa9883c4e21c", "1722487631997-cf1e0f92c2c4"] },
  "Corredores locales": { icon: Handshake, color: "from-cyan-600 to-blue-800", photos: ["1560518883-ce09059eeffa", "1729505305192-610539203144", "1722487631997-cf1e0f92c2c4"] },

  // venta-propiedades
  "Terrenos y parcelas": { icon: MapPinned, color: "from-amber-600 to-yellow-800", photos: ["1788639538138-4309a44d7e84", "1777739826173-b866e5d746db", "1788005797979-47df0fd036ff"] },
  "Casas en venta": { icon: House, color: "from-amber-600 to-yellow-800", photos: ["1570129477492-45c003edd2be", "1572120360610-d971b9d7767c", "1605146769289-440113cc3d00"] },
  "Cabañas en venta": { icon: House, color: "from-amber-600 to-yellow-800", photos: ["1780592018279-279aa3e91f8f", "1774174689250-b0d4aa85143b", "1792060025709-6a413b1a0a5b"] },
  "Corredores de propiedades": { icon: Handshake, color: "from-amber-600 to-yellow-800", photos: ["1560518883-ce09059eeffa", "1729505305192-610539203144", "1722487631997-cf1e0f92c2c4"] },

  // eventos
  "Ferias y fiestas": { icon: PartyPopper, color: "from-violet-600 to-purple-800", photos: ["1780767571176-6e173e76593d", "1773134491442-185e2221cd9d", "1464059728276-d877187d61a9"] },
  "Música en vivo": { icon: Music, color: "from-violet-600 to-purple-800", photos: ["1600779547877-be592ef5aad3", "1605340406960-f5b496c38b3d", "1506157786151-b8491531f063"] },
  "Campeonatos deportivos": { icon: Trophy, color: "from-violet-600 to-purple-800", photos: ["1667967699372-1c26d40dec46", "1637635753233-b45f6539136d", "1665680674724-3a3b3368e036"] },
  "Exposiciones": { icon: Palette, color: "from-violet-600 to-purple-800", photos: ["1606819717115-9159c900370b", "1578985824626-945a6f546304", "1563293743-a9761195b52e"] },
  "Talleres y charlas": { icon: Presentation, color: "from-violet-600 to-purple-800", photos: ["1529070538774-1843cb3265df", "1627931539006-d5c4677e05ea", "1594122230689-45899d9e6f69"] },

  // turismo
  "Agencias de turismo": { icon: Map, color: "from-teal-600 to-emerald-800", photos: ["1619467416348-6a782839e95f", "1511068797325-6083f0f872b1", "1488646953014-85cb44e25828"] },
  "Tours de día completo": { icon: Sun, color: "from-teal-600 to-emerald-800", photos: ["1655148614056-a276c2a26842", "1778961360732-a933eec367b8", "1603232644324-195c9e35bf62"] },
  "Excursiones grupales": { icon: Users, color: "from-teal-600 to-emerald-800", photos: ["1536607961765-592e80bcc19e", "1470922705278-a4e4695b3cdc", "1685608472240-6190d0531bf3"] },
  "Tours privados": { icon: Compass, color: "from-teal-600 to-emerald-800", photos: ["1539576776193-2c07122e5fee", "1501631259223-89d4e246ed23", "1541929705169-6860cb5b1de5"] },
  "Pesca deportiva": { icon: Fish, color: "from-teal-600 to-emerald-800", photos: ["1582658085438-790f8837944b", "1631305402240-8e0356df3334", "1697540018879-bf2812527640"] },
  "Buceo y snorkel": { icon: Anchor, color: "from-teal-600 to-emerald-800", photos: ["1664922114319-4700c0ef74b1", "1544551763-8dd44758c2dd", "1727095388910-e09f14913505"] },
  "Kayak y SUP": { icon: Waves, color: "from-teal-600 to-emerald-800", photos: ["1585658896557-c6f5ca07de5d", "1617610839501-af0079ef225d", "1678105079177-2c6dfb1ed6d7"] },
  "Tours en 4x4": { icon: CarFront, color: "from-teal-600 to-emerald-800", photos: ["1627666260441-eae51d475fe1", "1504752042672-baa680fbc518", "1762133858912-f22d86ac2b60"] },
  "Vuelos turísticos": { icon: Plane, color: "from-teal-600 to-emerald-800", photos: ["1758485363383-e82089de4d0e", "1586063029643-fd87377743ef", "1600189085981-80c902629362"] },
  "Paquetes vacacionales": { icon: Luggage, color: "from-teal-600 to-emerald-800", photos: ["1654355229863-95a8a7a779dd", "1523225918988-00624e6d8fee", "1654355205410-30ca4ba0dc22"] },

  // surf
  "Escuela de surf": { icon: Waves, color: "from-cyan-600 to-blue-700", photos: ["1730821466262-6e517c51ae2f", "1794174191512-86bc10b6e646", "1722515261499-6f5c955a99d6"] },
  "Arriendo de tablas": { icon: Waves, color: "from-cyan-600 to-blue-700", photos: ["1537519646099-335112f03225", "1759441876684-f7a4ba4117b0", "1743779035871-9653b8c58c24"] },
  "Trajes de neopreno": { icon: Shirt, color: "from-cyan-600 to-blue-700", photos: ["1619707282084-b63b3336f5ef", "1615839100440-6ac2c8576165", "1572882657877-2babd674b3e5"] },
  "Reparación de tablas": { icon: Wrench, color: "from-cyan-600 to-blue-700", photos: ["1594246159128-1ffde8775aef", "1624650404453-b5caad1b2d2b", "1733795445324-1bcf9e3e6e70"] },

  // deportes
  "Gimnasios": { icon: Dumbbell, color: "from-indigo-600 to-violet-800", photos: ["1534438327276-14e5300c3a48", "1623874514711-0f321325f318", "1771586791190-97ed536c54af"] },
  "Canchas de fútbol": { icon: Goal, color: "from-indigo-600 to-violet-800", photos: ["1784212022990-c27bff622c88", "1574629810360-7efbbe195018", "1772707715064-63ff704dfcf8"] },
  "Tenis y pádel": { icon: Trophy, color: "from-indigo-600 to-violet-800", photos: ["1567220720374-a67f33b2a6b9", "1622669253059-e345500cf0e9", "1617144520113-88ae706a86eb"] },
  "Yoga y pilates": { icon: Flower2, color: "from-indigo-600 to-violet-800", photos: ["1787647089849-d082bb425a4a", "1758274535230-3641d0632878", "1588286840104-8957b019727f"] },
  "Crossfit": { icon: Dumbbell, color: "from-indigo-600 to-violet-800", photos: ["1541534741688-6078c6bfb5c5", "1758875569256-f37c438cac65", "1517836357463-d25dfeac3438"] },
  "Piscinas": { icon: Waves, color: "from-indigo-600 to-violet-800", photos: ["1667357788291-ecb462359f57", "1730244548329-4ae2f4fcaa7c", "1792704757081-2905af0440d6"] },
  "Ciclismo de ruta": { icon: Bike, color: "from-indigo-600 to-violet-800", photos: ["1681295692638-97ace05f56b4", "1541625602330-2277a4c46182", "1631276893368-554b60393efb"] },
  "Mountain bike": { icon: Bike, color: "from-indigo-600 to-violet-800", photos: ["1652361561822-b2aa3f30416a", "1652361561601-8e1fb5ff80ef", "1645520719499-6856445fe4ad"] },
  "Escalada": { icon: Mountain, color: "from-indigo-600 to-violet-800", photos: ["1730659071194-4c833ac5da4e", "1536639070539-43ec572aca6d", "1644000452134-ea638f6f5ab9"] },

  // construccion
  "Empresas constructoras": { icon: HardHat, color: "from-orange-600 to-amber-800", photos: ["1504307651254-35680f356dfd", "1694521787799-ad4ad241cb39", "1640101086894-7d70c3e70179"] },
  "Arquitectos": { icon: DraftingCompass, color: "from-orange-600 to-amber-800", photos: ["1503387762-592deb58ef4e", "1603901622056-0a5bee231395", "1581674662583-5e89b374fae6"] },
  "Ingenieros civiles": { icon: HardHat, color: "from-orange-600 to-amber-800", photos: ["1694521787193-9293daeddbaa", "1694521787799-ad4ad241cb39", "1694521787673-28cbd8830ea5"] },
  "Topógrafos": { icon: Ruler, color: "from-orange-600 to-amber-800", photos: ["1654643353084-10e62e05b9bf", "1682063631532-b865521538fa", "1545186070-de624ed19875"] },
  "Movimiento de tierra y áridos": { icon: Truck, color: "from-orange-600 to-amber-800", photos: ["1760045788252-d8d386ea1d12", "1629807472592-2649bfa09f9c", "1618906460527-05607b30f84b"] },
  "Excavaciones y retroexcavadora": { icon: Shovel, color: "from-orange-600 to-amber-800", photos: ["1505833464198-4993b36cdfab", "1587919968590-fbc98cea6c9a", "1680463990599-9d318aaecf71"] },
  "Demoliciones": { icon: Hammer, color: "from-orange-600 to-amber-800", photos: ["1677588508537-5106322c2d40", "1616551569669-b60598758c4f", "1603655534191-ea4d80072bf6"] },
  "Electricistas certificados SEC": { icon: Zap, color: "from-orange-600 to-amber-800", photos: ["1621905251189-08b45d6a269e", "1732660780054-0cf9fadb9d30", "1576446470246-499c738d1c8e"] },
  "Gásfiter y plomería": { icon: Droplets, color: "from-orange-600 to-amber-800", photos: ["1676210134188-4c05dd172f89", "1676210134190-3f2c0d5cf58d", "1749532125405-70950966b0e5"] },
  "Maestros de construcción": { icon: HardHat, color: "from-orange-600 to-amber-800", photos: ["1553946550-4b8f3eea5451", "1489514354504-1653aa90e34e", "1630683924997-fe27050a0416"] },
  "Albañiles y estucadores": { icon: BrickWall, color: "from-orange-600 to-amber-800", photos: ["1704005446360-5f30e4276182", "1701850009190-2859ba2aeea6", "1704005446393-0262b4cb6877"] },
  "Carpinteros y mueblistas": { icon: Hammer, color: "from-orange-600 to-amber-800", photos: ["1659930087003-2d64e33181f7", "1426927308491-6380b6a9936f", "1631396326838-de37e5f8bcbc"] },
  "Pintores de casas": { icon: PaintRoller, color: "from-orange-600 to-amber-800", photos: ["1693985120993-e9b203ce7631", "1789841417999-67a24a247c90", "1562259949-e8e7689d7828"] },
  "Techumbres y hojalatería": { icon: House, color: "from-orange-600 to-amber-800", photos: ["1635424824849-1b09bdcc55b1", "1635424824800-692767998d07", "1726589004565-bedfba94d3a2"] },
  "Soldadores y maestranza": { icon: Flame, color: "from-orange-600 to-amber-800", photos: ["1609348632802-b952f368fc3a", "1668140736531-d23950307b3c", "1714504904786-b6732390b206"] },
  "Cerrajerías 24h": { icon: KeyRound, color: "from-orange-600 to-amber-800", photos: ["1685886069739-c1b96bba7953", "1585914641050-fa9883c4e21c", "1562259929-b4e1fd3aef09"] },
  "Vidrierías y aluminio": { icon: AppWindow, color: "from-orange-600 to-amber-800", photos: ["1641035856054-55ee7bf8b02a", "1572739275114-ec3764ba1477", "1736593319421-250e17bb2f11"] },
  "Instaladores de cerámica": { icon: Grid2x2, color: "from-orange-600 to-amber-800", photos: ["1734079692087-91bac04efcd1", "1747729495579-b26ab7b9c3a6", "1656646523907-97b094c7e63a"] },
  "Climatización y aire acondicionado": { icon: Snowflake, color: "from-orange-600 to-amber-800", photos: ["1762341123870-d706f257a12e", "1759772238012-9d5ad59ae637", "1776860150250-757406c52438"] },
  "Calefactores y estufas": { icon: Flame, color: "from-orange-600 to-amber-800", photos: ["1605357625516-575fec3e086b", "1644853347773-6274a23ef868", "1678274909137-ae0677d24a9b"] },
  "Paneles solares e instaladores": { icon: Sun, color: "from-orange-600 to-amber-800", photos: ["1624397640148-949b1732bb0a", "1655300256335-beef51a914fe", "1655300256486-4ec7251bf84e"] },
  "Maestros pisos flotantes": { icon: Layers, color: "from-orange-600 to-amber-800", photos: ["1655457397686-4dd23e78a918", "1731185752376-a4cf3e8556fa", "1560185008-b033106af5c3"] },
  "Tapicería y cortinas": { icon: Sofa, color: "from-orange-600 to-amber-800", photos: ["1624516268152-1e48624026ed", "1623353283172-2518d7e6f5ab", "1775289405724-70fcfc3a2ba8"] },
  "Riego y jardinería": { icon: Sprout, color: "from-orange-600 to-amber-800", photos: ["1767533427586-436b683f34ef", "1622122123829-e0490a288d04", "1541955193702-9ca03b1bb11a"] },
  "Poda y tala de árboles": { icon: TreePine, color: "from-orange-600 to-amber-800", photos: ["1781642945922-b9452456d658", "1617143520628-86934f404d06", "1684332666088-f35b252b5aca"] },
  "Limpieza de fosas sépticas": { icon: Truck, color: "from-orange-600 to-amber-800", photos: ["1757191462487-6c6c0fe97edd", "1757191462578-7c59fa85b016", "1706432615407-e3a4136cb340"] },
  "Destape de alcantarillado": { icon: Wrench, color: "from-orange-600 to-amber-800", photos: ["1709086566068-3a5d99097f7f", "1779518083245-bb0397ac17f9", "1766497278321-dff63e463f72"] },
  "Gas a domicilio": { icon: Flame, color: "from-orange-600 to-amber-800", photos: ["1664396113489-e50bddd4a777", "1607324772107-8ad6740ca195", "1644217209694-5ca176114adb"] },
  "Cerrajería": { icon: KeyRound, color: "from-orange-600 to-amber-800", photos: ["1685886069739-c1b96bba7953", "1585914641050-fa9883c4e21c", "1562259929-b4e1fd3aef09"] },
  "Aseo a domicilio": { icon: Sparkles, color: "from-orange-600 to-amber-800", photos: ["1758273238415-01ec03d9ef27", "1585421514284-efb74c2b69ba", "1758273705438-2bb9e0eb21b7"] },
  "Jardinería": { icon: Flower2, color: "from-orange-600 to-amber-800", photos: ["1611843467160-25afb8df1074", "1710666184386-9f42d0227237", "1524247108137-732e0f642303"] },
  "Reparación de electrodomésticos": { icon: WashingMachine, color: "from-orange-600 to-amber-800", photos: ["1626806819282-2c1dc01a5e0c", "1691729086731-a8f0b124986c", "1662220984920-3bd1f88e846f"] },
  "Pintura y reparaciones del hogar": { icon: PaintBucket, color: "from-orange-600 to-amber-800", photos: ["1599619585752-c3edb42a414c", "1621685682093-3b8016dcb57d", "1605201470550-f107ba6fdad3"] },

  // profesionales
  "Abogados": { icon: Scale, color: "from-slate-600 to-slate-800", photos: ["1618771623063-6c3faa854a61", "1593115057322-e94b77572f20", "1767972159871-b9f5d320be2b"] },
  "Contadores auditores": { icon: Calculator, color: "from-slate-600 to-slate-800", photos: ["1626266061368-46a8f578ddd6", "1709880945165-d2208c6ad2ec", "1648201637025-1c77b9be3013"] },
  "Notarías y trámites": { icon: FileSignature, color: "from-slate-600 to-slate-800", photos: ["1521791055366-0d553872125f", "1450101499163-c8848c66ca85", "1664463760781-f159dfe3af30"] },
  "Diseñadores gráficos": { icon: PenTool, color: "from-slate-600 to-slate-800", photos: ["1572044162444-ad60f128bdea", "1716471330463-f475b00f0506", "1487338875411-8880f74114a2"] },
  "Fotógrafos y video": { icon: Camera, color: "from-slate-600 to-slate-800", photos: ["1542038784456-1ea8e935640e", "1541516160071-4bb0c5af65ba", "1495707902641-75cac588d2e9"] },
  "Imprentas y rotulación": { icon: Printer, color: "from-slate-600 to-slate-800", photos: ["1503694978374-8a2fa686963a", "1693031630369-bd429a57f115", "1581079289196-67865ea83118"] },
  "Profesores particulares": { icon: BookOpen, color: "from-slate-600 to-slate-800", photos: ["1758685733985-695e588224d5", "1758525861586-1c8c8e424dc8", "1758525861699-bde56139611f"] },
  "Mudanzas y fletes": { icon: Package, color: "from-slate-600 to-slate-800", photos: ["1714647211902-bb711d643a17", "1624137308703-e1da1ca881df", "1600725935160-f67ee4f6084a"] },
  "Bodegaje y self-storage": { icon: Warehouse, color: "from-slate-600 to-slate-800", photos: ["1694601618351-dbbbb2b8934f", "1770720086655-22f3d1205dc2", "1649313444539-a8900c5cdc54"] },
  "Fumigación y control de plagas": { icon: Bug, color: "from-slate-600 to-slate-800", photos: ["1670989292166-8b20b9530438", "1747659629851-a92bd71149f6", "1628267138997-2bd92e89aaf7"] },
  "Limpieza de hogar y oficina": { icon: SprayCan, color: "from-slate-600 to-slate-800", photos: ["1781637590564-01c65dbf2039", "1581578731548-c64695cc6952", "1627905646269-7f034dcc5738"] },
  "Lavado de alfombras y tapices": { icon: Sparkles, color: "from-slate-600 to-slate-800", photos: ["1758523670739-0d26a3ee976d", "1758273238840-1be755d0f064", "1781637590564-01c65dbf2039"] },
  "Servicio técnico computadores": { icon: Laptop, color: "from-slate-600 to-slate-800", photos: ["1788025487883-c59e1f8edcaa", "1591238372338-22d30c883a86", "1785947058973-43d5e9c64ef7"] },
  "Servicio técnico celulares": { icon: Smartphone, color: "from-slate-600 to-slate-800", photos: ["1639776738932-956082f0b704", "1566728595333-75a1d7cae961", "1539331586018-346b53b2aaa4"] },
  "Reparación electrodomésticos": { icon: WashingMachine, color: "from-slate-600 to-slate-800", photos: ["1626806819282-2c1dc01a5e0c", "1691729086731-a8f0b124986c", "1662220984920-3bd1f88e846f"] },
  "Servicio técnico refrigeración": { icon: Refrigerator, color: "from-slate-600 to-slate-800", photos: ["1629042306548-1bfb25a3ff78", "1682888818589-404faaa4dbc9", "1646592491578-01b3053d9053"] },
  "Mecánicos automotrices": { icon: Wrench, color: "from-slate-600 to-slate-800", photos: ["1771340012319-0b4fca008b54", "1613214150333-53afb7561e6d", "1676018366904-c083ed678e60"] },
  "Vulcanizaciones": { icon: CircleDot, color: "from-slate-600 to-slate-800", photos: ["1645445522156-9ac06bc7a767", "1613214149922-f1809c99b414", "1593699199342-59b40e08f0ac"] },
  "Desabolladura y pintura": { icon: Car, color: "from-slate-600 to-slate-800", photos: ["1632605192331-085fa2082575", "1795165315793-854d5acb90c7", "1658244546876-d82cbf1a1c9e"] },
  "Servicio técnico motos": { icon: Bike, color: "from-slate-600 to-slate-800", photos: ["1650569663281-44a28c984e2a", "1578474005126-89909099fed6", "1600920716019-2da25833765d"] },
  "Servicio técnico náutico": { icon: Ship, color: "from-slate-600 to-slate-800", photos: ["1611824474979-8b47a5e0d7b2", "1562814981-029001175685", "1604914391861-1f4ad6844d15"] },
  "Peluquerías y barberías": { icon: Scissors, color: "from-slate-600 to-slate-800", photos: ["1593702275687-f8b402bf1fb5", "1585747860715-2ba37e788b70", "1621605815971-fbc98d665033"] },
  "Manicure y estética": { icon: Hand, color: "from-slate-600 to-slate-800", photos: ["1632345031435-8727f6897d53", "1630843599725-32ead7671867", "1659391542239-9648f307c0b1"] },
  "Lavanderías": { icon: WashingMachine, color: "from-slate-600 to-slate-800", photos: ["1775380900537-51cbb8ea9888", "1550025005-05b9002486c5", "1635274605638-d44babc08a4f"] },
  "Sastrería y arreglos": { icon: Scissors, color: "from-slate-600 to-slate-800", photos: ["1564848534648-558dc1ef55c7", "1626274890657-e28d5b65b04b", "1649182369902-adc2d56cd6c9"] },
  "Banquetería y catering": { icon: ChefHat, color: "from-slate-600 to-slate-800", photos: ["1671612451404-f4f8fc5fe25e", "1576842546422-60562b9242ae", "1616668856493-9df876327739"] },
  "Arriendo de toldos y mobiliario": { icon: Tent, color: "from-slate-600 to-slate-800", photos: ["1797366834066-e8d6a2974b37", "1775476793931-cb484f197760", "1772127822525-7eda37383b9f"] },
  "Animación de eventos": { icon: PartyPopper, color: "from-slate-600 to-slate-800", photos: ["1611142288262-3bb8f5fc45d7", "1530103862676-de8c9debad1d", "1741969494307-55394e3e4071"] },
  "DJ y amplificación": { icon: Headphones, color: "from-slate-600 to-slate-800", photos: ["1759646827291-f4fb0f575944", "1571266028243-d220c6a7edbf", "1526979118433-63c7344f06f1"] },
  "Cuidado de adultos mayores": { icon: HeartHandshake, color: "from-slate-600 to-slate-800", photos: ["1586324304780-c9a5031a3599", "1603839834958-ae04ebbb3ec1", "1775049728396-d641f91f6c62"] },
  "Niñeras y cuidado infantil": { icon: Baby, color: "from-slate-600 to-slate-800", photos: ["1537655780520-1e392ead81f2", "1504484656217-38f8ffc617f9", "1709380824789-233745078904"] },
  "Paseadores de mascotas": { icon: Dog, color: "from-slate-600 to-slate-800", photos: ["1659639237692-2442096a1f04", "1530700131180-d43d9b8cc41f", "1569992274375-e56b14e234f1"] },
  "Peluquería canina": { icon: Dog, color: "from-slate-600 to-slate-800", photos: ["1719464454959-9cf304ef4774", "1611173622933-91942d394b04", "1789846958808-a0a7c61bf4c7"] },

  // educacion
  "Jardines infantiles": { icon: Blocks, color: "from-blue-600 to-indigo-800", photos: ["1761208663763-c4d30657c910", "1567746455504-cb3213f8f5b8", "1786667395574-8121327f52c8"] },
  "Colegios particulares": { icon: School, color: "from-blue-600 to-indigo-800", photos: ["1588072432836-e10032774350", "1580582932707-520aed937b7b", "1740635341299-3b8e3490f546"] },
  "Institutos profesionales": { icon: GraduationCap, color: "from-blue-600 to-indigo-800", photos: ["1758270704763-22072a90d3b6", "1543269865-cbf427effbad", "1523240795612-9a054b0db644"] },
  "Academias de idiomas": { icon: Languages, color: "from-blue-600 to-indigo-800", photos: ["1758270703928-6a8597669abc", "1673515334893-2c20c91d0e93", "1668092547528-62bdec358652"] },
  "Escuelas de música": { icon: Music, color: "from-blue-600 to-indigo-800", photos: ["1536594527669-2f555de54e95", "1588450523206-e0b048d8f4d3", "1488376739361-ed24c9beb6d0"] },
  "Talleres infantiles": { icon: Palette, color: "from-blue-600 to-indigo-800", photos: ["1607211851821-8be3cd6146f0", "1617117206620-b01f2919ff86", "1708795921147-f747d1ff86b4"] },
};

export const examplePhotoUrl = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&h=600&q=70`;
