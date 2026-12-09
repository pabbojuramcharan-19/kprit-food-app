// Product photography is served from Unsplash. Replace these URLs with licensed/local
// assets before production deployment; remote image availability depends on the provider.
const photo = (id, width = 640) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`

export const products = [
  { id:'tomato', name:'Fresh Tomatoes', category:'Vegetables', group:'veg', filter:'Root Vegetables', qty:'500 g', price:32, mrp:40, image:photo('photo-1546094096-0df4bcaaa337') },
  { id:'onion', name:'Red Onions', category:'Vegetables', group:'veg', filter:'Root Vegetables', qty:'1 kg', price:38, mrp:45, image:photo('photo-1518977676601-b53f82aba655') },
  { id:'potato', name:'Farm Potatoes', category:'Vegetables', group:'veg', filter:'Root Vegetables', qty:'1 kg', price:30, mrp:36, image:photo('photo-1518977676601-b53f82aba655&sat=-35') },
  { id:'carrot', name:'Fresh Carrots', category:'Vegetables', group:'veg', filter:'Root Vegetables', qty:'500 g', price:35, mrp:42, image:photo('photo-1445282768818-728615cc910a') },
  { id:'cabbage', name:'Green Cabbage', category:'Vegetables', group:'veg', filter:'Vegetables', qty:'1 pc', price:28, mrp:35, image:photo('photo-1594282486552-05b4d80fbb9f') },
  { id:'cauliflower', name:'Cauliflower', category:'Vegetables', group:'veg', filter:'Vegetables', qty:'1 pc', price:42, mrp:50, image:photo('photo-1568584711075-3d021a7c3ca3') },
  { id:'spinach', name:'Fresh Spinach', category:'Vegetables', group:'veg', filter:'Leafy Vegetables', qty:'250 g', price:22, mrp:28, image:photo('photo-1576045057995-568f588f82fb') },
  { id:'broccoli', name:'Green Broccoli', category:'Vegetables', group:'veg', filter:'Vegetables', qty:'1 pc', price:65, mrp:80, image:photo('photo-1459411621453-7b03977f4bfc') },
  { id:'chilli', name:'Green Chilli', category:'Vegetables', group:'veg', filter:'Vegetables', qty:'100 g', price:16, mrp:20, image:photo('photo-1518977676601-b53f82aba655') },
  { id:'capsicum', name:'Green Capsicum', category:'Vegetables', group:'veg', filter:'Vegetables', qty:'500 g', price:44, mrp:55, image:photo('photo-1563565375-f3fdfdbefa83') },
  { id:'cucumber', name:'Fresh Cucumber', category:'Vegetables', group:'veg', filter:'Vegetables', qty:'500 g', price:24, mrp:30, image:photo('photo-1604977042946-1eecc30f269e') },
  { id:'banana', name:'Robusta Banana', category:'Fruits', group:'veg', filter:'Fresh Fruits', qty:'6 pcs', price:42, mrp:50, image:photo('photo-1571771894821-ce9b6c11b08e') },
  { id:'apple', name:'Royal Gala Apples', category:'Fruits', group:'veg', filter:'Fresh Fruits', qty:'4 pcs', price:115, mrp:140, image:photo('photo-1560806887-1e4cd0b6cbd6') },
  { id:'orange', name:'Juicy Oranges', category:'Fruits', group:'veg', filter:'Fresh Fruits', qty:'1 kg', price:78, mrp:95, image:photo('photo-1547514701-42782101795e') },
  { id:'pomegranate', name:'Pomegranate', category:'Fruits', group:'veg', filter:'Fresh Fruits', qty:'2 pcs', price:88, mrp:105, image:photo('photo-1541344999736-83eca272f6fc') },
  { id:'grapes', name:'Green Grapes', category:'Fruits', group:'veg', filter:'Fresh Fruits', qty:'500 g', price:68, mrp:80, image:photo('photo-1537640538966-79f369143f8f') },
  { id:'chicken-whole', name:'Fresh Whole Chicken', category:'Chicken', group:'nonveg', filter:'Chicken', qty:'1 kg', price:189, mrp:220, image:photo('photo-1604503468506-a8da13d82791') },
  { id:'chicken-breast', name:'Chicken Breast', category:'Chicken', group:'nonveg', filter:'Chicken', qty:'500 g', price:159, mrp:185, image:photo('photo-1604503468506-a8da13d82791&sat=-40') },
  { id:'chicken-curry', name:'Chicken Curry Cut', category:'Chicken', group:'nonveg', filter:'Chicken', qty:'500 g', price:139, mrp:165, image:photo('photo-1587593810167-a84920ea0781') },
  { id:'drumsticks', name:'Chicken Drumsticks', category:'Chicken', group:'nonveg', filter:'Chicken', qty:'500 g', price:169, mrp:195, image:photo('photo-1527477396000-e27163b481c2') },
  { id:'wings', name:'Chicken Wings', category:'Chicken', group:'nonveg', filter:'Ready-to-Cook', qty:'500 g', price:129, mrp:155, image:photo('photo-1527477396000-e27163b481c2&sat=-35') },
  { id:'boneless', name:'Boneless Chicken', category:'Chicken', group:'nonveg', filter:'Chicken', qty:'500 g', price:179, mrp:210, image:photo('photo-1604503468506-a8da13d82791&crop=entropy') },
  { id:'mutton', name:'Fresh Mutton', category:'Mutton', group:'nonveg', filter:'Mutton', qty:'500 g', price:349, mrp:390, image:photo('photo-1607623814075-e51df1bdc82f') },
  { id:'mutton-curry', name:'Mutton Curry Cut', category:'Mutton', group:'nonveg', filter:'Mutton', qty:'500 g', price:329, mrp:370, image:photo('photo-1607623814075-e51df1bdc82f&sat=-25') },
  { id:'keema', name:'Mutton Keema', category:'Mutton', group:'nonveg', filter:'Mutton', qty:'250 g', price:199, mrp:225, image:photo('photo-1607623814075-e51df1bdc82f&crop=entropy') },
  { id:'rohu', name:'Rohu Fish', category:'Fish', group:'nonveg', filter:'Fish', qty:'500 g', price:145, mrp:170, image:photo('photo-1510130387422-82bed34b37e9') },
  { id:'seer', name:'Seer Fish Slices', category:'Fish', group:'nonveg', filter:'Fish', qty:'500 g', price:399, mrp:450, image:photo('photo-1510130387422-82bed34b37e9&sat=-30') },
  { id:'prawns', name:'Fresh Prawns', category:'Seafood', group:'nonveg', filter:'Seafood', qty:'250 g', price:229, mrp:260, image:photo('photo-1565680018434-b513d5e5fd47') },
]
export const vegProducts = products.filter(p => p.group === 'veg')
export const nonVegProducts = products.filter(p => p.group === 'nonveg')
