import {
  bumperImage,
  batteryImage,
  doorImage,
  engineImage,
  chassisImage,
  headlampImage,
  mirrorImage,
  breaksImage,
  rimImage,
  suspensionImage
} from "images/categories";

const categories = [
  {
    _id: "1",
    name: "Doors",
    quantity: 120,
    addedLast24Hours: 5,
    image: doorImage,
  },
  {
    _id: "2",
    name: "Battery",
    quantity: 85,
    addedLast24Hours: 8,
    image: batteryImage,
  },
  {
    _id: "3",
    name: "Engines part",
    quantity: 150,
    addedLast24Hours: 10,
    image: engineImage,
  },
  {
    _id: "4",
    name: "Wheels",
    quantity: 300,
    addedLast24Hours: 20,
    image: rimImage,
  },
  {
    _id: "5",
    name: "Headlamp",
    quantity: 95,
    addedLast24Hours: 4,
    image: headlampImage,
  },
  {
    _id: "6",
    name: "Mirrors",
    quantity: 70,
    addedLast24Hours: 3,
    image: mirrorImage,
  },
  {
    _id: "7",
    name: "Breaks",
    quantity: 110,
    addedLast24Hours: 6,
    image: breaksImage,
  },
  {
    _id: "8",
    name: "Bumpers",
    quantity: 60,
    addedLast24Hours: 2,
    image: bumperImage,
  },
  {
    _id: "9",
    name: "Chassis",
    quantity: 40,
    addedLast24Hours: 1,
    image: chassisImage,
  },
  {
    _id: "10",
    name: "Suspension",
    quantity: 55,
    addedLast24Hours: 5,
    image: suspensionImage,
  }
];

export default categories;

