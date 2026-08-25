const carsData = [
  {
    id: "alto-k10",
    brand: "Maruti Suzuki",
    model: "Alto K10",
    priceRange: "3.70 – 5.45 Lakh",
    priceMin: 370000,
    priceMax: 545000,
    type: "Hatchback",
    fuelOptions: ["Petrol"],
    year: 2023,
    engine: "998 cc",
    mileage: "24.39 kmpl",
    seating: 5,
    safety: "2 Airbags, ABS",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: "renault-kwid",
    brand: "Renault",
    model: "KWID",
    priceRange: "4.53 – 5.85 Lakh",
    priceMin: 453000,
    priceMax: 585000,
    type: "Hatchback",
    fuelOptions: ["Petrol"],
    year: 2023,
    engine: "999 cc",
    mileage: "22.3 kmpl",
    seating: 5,
    safety: "2 Airbags, ABS, EBD",
    image: "https://images.unsplash.com/photo-1619405399517-d7fce0f13302?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1619405399517-d7fce0f13302?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: "tata-tiago",
    brand: "Tata",
    model: "Tiago",
    priceRange: "4.70 – 8.55 Lakh",
    priceMin: 470000,
    priceMax: 855000,
    type: "Hatchback",
    fuelOptions: ["Petrol", "CNG"],
    year: 2024,
    engine: "1199 cc",
    mileage: "19.0 kmpl / 26.49 km/kg",
    seating: 5,
    safety: "4 Star GNCAP, 2 Airbags",
    image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: "wagon-r",
    brand: "Maruti Suzuki",
    model: "Wagon R",
    priceRange: "4.99 – 7.24 Lakh",
    priceMin: 499000,
    priceMax: 724000,
    type: "Hatchback",
    fuelOptions: ["Petrol", "CNG"],
    year: 2023,
    engine: "998 cc / 1197 cc",
    mileage: "24.35 kmpl / 34.05 km/kg",
    seating: 5,
    safety: "2 Airbags, ABS, ESP",
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fd?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fd?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: "swift",
    brand: "Maruti Suzuki",
    model: "Swift",
    priceRange: "5.84 – 8.89 Lakh",
    priceMin: 584000,
    priceMax: 889000,
    type: "Hatchback",
    fuelOptions: ["Petrol", "CNG"],
    year: 2024,
    engine: "1197 cc",
    mileage: "22.56 kmpl / 30.9 km/kg",
    seating: 5,
    safety: "2 Airbags, ABS with EBD",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: "tata-punch",
    brand: "Tata",
    model: "Punch",
    priceRange: "5.70 – 10.67 Lakh",
    priceMin: 570000,
    priceMax: 1067000,
    type: "Compact SUV",
    fuelOptions: ["Petrol", "CNG"],
    year: 2024,
    engine: "1199 cc",
    mileage: "20.09 kmpl / 26.99 km/kg",
    seating: 5,
    safety: "5 Star GNCAP, 2 Airbags",
    image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: "baleno",
    brand: "Maruti Suzuki",
    model: "Baleno",
    priceRange: "5.99 – 9.47 Lakh",
    priceMin: 599000,
    priceMax: 947000,
    type: "Hatchback",
    fuelOptions: ["Petrol"],
    year: 2023,
    engine: "1197 cc",
    mileage: "22.35 kmpl",
    seating: 5,
    safety: "Up to 6 Airbags, ABS",
    image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: "brezza",
    brand: "Maruti Suzuki",
    model: "Brezza",
    priceRange: "7.40 – 13.71 Lakh",
    priceMin: 740000,
    priceMax: 1371000,
    type: "SUV",
    fuelOptions: ["Petrol", "CNG"],
    year: 2024,
    engine: "1462 cc",
    mileage: "19.8 kmpl / 25.51 km/kg",
    seating: 5,
    safety: "Up to 6 Airbags, 360 View",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: "nexon",
    brand: "Tata",
    model: "Nexon",
    priceRange: "7.40 – 14.30 Lakh",
    priceMin: 740000,
    priceMax: 1430000,
    type: "SUV",
    fuelOptions: ["Petrol", "Diesel", "CNG"],
    year: 2024,
    engine: "1199 cc / 1497 cc",
    mileage: "17.44 - 23.23 kmpl",
    seating: 5,
    safety: "5 Star GNCAP, 6 Airbags",
    image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: "venue",
    brand: "Hyundai",
    model: "Venue",
    priceRange: "7.90 – 15.51 Lakh",
    priceMin: 790000,
    priceMax: 1551000,
    type: "SUV",
    fuelOptions: ["Petrol", "Diesel"],
    year: 2023,
    engine: "998 cc - 1493 cc",
    mileage: "17.5 - 23.4 kmpl",
    seating: 5,
    safety: "6 Airbags, TPMS",
    image: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: "bolero",
    brand: "Mahindra",
    model: "Bolero",
    priceRange: "7.99 – 9.69 Lakh",
    priceMin: 799000,
    priceMax: 969000,
    type: "SUV",
    fuelOptions: ["Diesel"],
    year: 2022,
    engine: "1493 cc",
    mileage: "16.0 kmpl",
    seating: 7,
    safety: "2 Airbags, ABS",
    image: "https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: "bolero-neo",
    brand: "Mahindra",
    model: "Bolero Neo",
    priceRange: "8.49 – 10.49 Lakh",
    priceMin: 849000,
    priceMax: 1049000,
    type: "SUV",
    fuelOptions: ["Diesel"],
    year: 2023,
    engine: "1493 cc",
    mileage: "17.29 kmpl",
    seating: 7,
    safety: "2 Airbags, Cornering Brake Control",
    image: "https://images.unsplash.com/photo-1533106497176-45ae19e68ba2?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1533106497176-45ae19e68ba2?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: "thar",
    brand: "Mahindra",
    model: "Thar",
    priceRange: "9.99 – 16.99 Lakh",
    priceMin: 999000,
    priceMax: 1699000,
    type: "SUV",
    fuelOptions: ["Petrol", "Diesel"],
    year: 2024,
    engine: "1497 cc - 2184 cc",
    mileage: "15.2 kmpl",
    seating: 4,
    safety: "4 Star GNCAP, Roll Cage",
    image: "https://images.unsplash.com/photo-1616423640778-28d1b53229bd?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1616423640778-28d1b53229bd?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: "creta",
    brand: "Hyundai",
    model: "Creta",
    priceRange: "10.91 – 20.06 Lakh",
    priceMin: 1091000,
    priceMax: 2006000,
    type: "SUV",
    fuelOptions: ["Petrol", "Diesel"],
    year: 2024,
    engine: "1493 cc - 1497 cc",
    mileage: "17.4 - 21.8 kmpl",
    seating: 5,
    safety: "6 Airbags, Level 2 ADAS",
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: "seltos",
    brand: "Kia",
    model: "Seltos",
    priceRange: "11.00 – 21.82 Lakh",
    priceMin: 1100000,
    priceMax: 2182000,
    type: "SUV",
    fuelOptions: ["Petrol", "Diesel"],
    year: 2024,
    engine: "1482 cc - 1497 cc",
    mileage: "17.0 - 20.7 kmpl",
    seating: 5,
    safety: "6 Airbags, ADAS Level 2",
    image: "https://images.unsplash.com/photo-1593510987185-1ec2256148a3?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1593510987185-1ec2256148a3?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: "sierra",
    brand: "Tata",
    model: "Sierra",
    priceRange: "11.49 – 21.29 Lakh",
    priceMin: 1149000,
    priceMax: 2129000,
    type: "SUV",
    fuelOptions: ["Petrol", "Diesel"],
    year: 2025,
    engine: "1497 cc",
    mileage: "16.5 kmpl",
    seating: 5,
    safety: "6 Airbags, Advanced safety",
    image: "https://images.unsplash.com/photo-1550212371-55c918c502da?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1550212371-55c918c502da?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: "scorpio",
    brand: "Mahindra",
    model: "Scorpio Classic",
    priceRange: "13.37 – 17.40 Lakh",
    priceMin: 1337000,
    priceMax: 1740000,
    type: "SUV",
    fuelOptions: ["Diesel"],
    year: 2023,
    engine: "2184 cc",
    mileage: "15.0 kmpl",
    seating: 7,
    safety: "2 Airbags, Robust Body",
    image: "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: "scorpio-n",
    brand: "Mahindra",
    model: "Scorpio N",
    priceRange: "13.69 – 25.49 Lakh",
    priceMin: 1369000,
    priceMax: 2549000,
    type: "SUV",
    fuelOptions: ["Petrol", "Diesel"],
    year: 2024,
    engine: "1997 cc - 2184 cc",
    mileage: "14.5 kmpl",
    seating: 7,
    safety: "5 Star GNCAP",
    image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: "be-6",
    brand: "Mahindra",
    model: "BE 6",
    priceRange: "19.45 – 26.95 Lakh",
    priceMin: 1945000,
    priceMax: 2695000,
    type: "Electric SUV",
    fuelOptions: ["Electric"],
    year: 2025,
    engine: "EV Motor",
    mileage: "450 km/charge",
    seating: 5,
    safety: "Advanced EV Platform safety",
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: "hilux",
    brand: "Toyota",
    model: "Hilux",
    priceRange: "31.99 – 36.69 Lakh",
    priceMin: 3199000,
    priceMax: 3669000,
    type: "Pickup Truck",
    fuelOptions: ["Diesel"],
    year: 2023,
    engine: "2755 cc",
    mileage: "10.0 kmpl",
    seating: 5,
    safety: "7 Airbags, VSC",
    image: "https://images.unsplash.com/photo-1582260655866-9e96fbb5b1f5?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1582260655866-9e96fbb5b1f5?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: "fortuner",
    brand: "Toyota",
    model: "Fortuner",
    priceRange: "34.76 – 50.46 Lakh",
    priceMin: 3476000,
    priceMax: 5046000,
    type: "SUV",
    fuelOptions: ["Petrol", "Diesel"],
    year: 2024,
    engine: "2694 cc - 2755 cc",
    mileage: "10.0 - 14.4 kmpl",
    seating: 7,
    safety: "7 Airbags, Vehicle Stability",
    image: "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: "bmw-x1",
    brand: "BMW",
    model: "X1",
    priceRange: "49.90 – 50.90 Lakh",
    priceMin: 4990000,
    priceMax: 5090000,
    type: "Luxury SUV",
    fuelOptions: ["Petrol"],
    year: 2024,
    engine: "1499 cc",
    mileage: "16.3 kmpl",
    seating: 5,
    safety: "6 Airbags, Dynamic Stability Control",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: "audi-q3",
    brand: "Audi",
    model: "Q3",
    priceRange: "43.67 – 52.31 Lakh",
    priceMin: 4367000,
    priceMax: 5231000,
    type: "Luxury SUV",
    fuelOptions: ["Petrol"],
    year: 2024,
    engine: "1984 cc",
    mileage: "14.93 kmpl",
    seating: 5,
    safety: "6 Airbags, Audi Pre Sense",
    image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: "mcpura",
    brand: "Maserati",
    model: "MCPura",
    priceRange: "4.12 – 5.12 Cr",
    priceMin: 41200000,
    priceMax: 51200000,
    type: "Luxury Sedan",
    fuelOptions: ["Petrol"],
    year: 2024,
    engine: "2992 cc",
    mileage: "8.5 kmpl",
    seating: 4,
    safety: "Advanced Driver Assistance",
    image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: "range-rover",
    brand: "Land Rover",
    model: "Range Rover",
    priceRange: "2.40 – 3.83 Cr",
    priceMin: 24000000,
    priceMax: 38300000,
    type: "Luxury SUV",
    fuelOptions: ["Petrol", "Diesel"],
    year: 2024,
    engine: "2996 cc - 4395 cc",
    mileage: "8.77 - 13.16 kmpl",
    seating: 5,
    safety: "3D Surround Camera, ClearSight",
    image: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&q=80&w=800"
    ]
  }
];

if (typeof module !== 'undefined') {
  module.exports = carsData;
}
