// Placeholder photos from Wikimedia Commons, loaded from the internet.
// Replace with your own photos before release. Most licences below need a visible credit.
const BASE = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/';
// Wikimedia asks apps to identify themselves (browsers do this on their own)
const src = (path) => ({ uri: BASE + path, headers: { 'User-Agent': 'EngineeringToolsERP-Demo/1.0' } });

export const PHOTOS = {
  // Mauro Cateb, CC BY-SA 4.0
  insert: src('7/72/Tungsten_carbide_inserts.jpg/500px-Tungsten_carbide_inserts.jpg'),
  // andersen_mrjh, CC BY-SA 2.0
  drill: src('d/d0/Twist_Drill_Bit_%286954956907%29.jpg/500px-Twist_Drill_Bit_%286954956907%29.jpg'),
  // Susan Wright, public domain
  bolt: src('6/68/Hex_head_bolt.tif/lossless-page1-500px-Hex_head_bolt.tif.png'),
  // Glenn McKechnie, CC BY-SA 3.0
  cnc: src('0/07/MoriSeikiLathe.jpg/500px-MoriSeikiLathe.jpg'),
  // Hardyplants, CC0
  drillpress: src('7/7f/Induction_motor_drill_press.jpg/500px-Induction_motor_drill_press.jpg'),
  // RG72, CC BY-SA 4.0
  mill: src('0/09/Fabriko_de_Sichuan_Jinxing_Compressor_Manufacturing_Co.%2C_Ltd_03.jpg/500px-Fabriko_de_Sichuan_Jinxing_Compressor_Manufacturing_Co.%2C_Ltd_03.jpg'),
  // Robbie Sproule, CC BY 2.0
  gate: src('f/f7/Private_factory_guard.jpg/500px-Private_factory_guard.jpg'),
  // heb, CC BY-SA 3.0
  inward: src('1/1e/UNICEF_pallets_02.jpg/500px-UNICEF_pallets_02.jpg'),
  // Atin, CC BY 2.0
  issue: src('0/09/Lego_shelves.jpg/500px-Lego_shelves.jpg'),
  // ITCENTRELJN, CC0
  visitor: src('6/64/Reception_Desk.jpg/500px-Reception_Desk.jpg'),
  // LHOON, CC BY-SA 2.5
  tickets: src('c/c9/Drillpress.jpg/500px-Drillpress.jpg'),
  // Glenn McKechnie, CC BY-SA 2.0
  machines: src('1/16/Makino-S33-MachiningCenter-example.jpg/500px-Makino-S33-MachiningCenter-example.jpg'),
  // NOIRLab/NSF/AURA/T. Slovinsky, CC BY 4.0
  planning: src('c/cd/NOIRLab_HQ_Machine_Shop_%286V6A0724-CC%29.tiff/lossy-page1-500px-NOIRLab_HQ_Machine_Shop_%286V6A0724-CC%29.tiff.jpg'),
  // Joost J. Bakker, CC BY 2.0
  dispatch: src('1/1f/Truck_trailer_loading_dock_-_Flickr_-_Joost_J._Bakker_IJmuiden.jpg/500px-Truck_trailer_loading_dock_-_Flickr_-_Joost_J._Bakker_IJmuiden.jpg'),
  // Eric Fischer, CC BY 2.0
  delivery: src('c/cf/Truck_backs_up_to_loading_dock_%2842111562102%29.jpg/500px-Truck_backs_up_to_loading_dock_%2842111562102%29.jpg'),
  // falco, CC0
  projects: src('1/1e/Conveyor_system_in_a_factory.jpg/500px-Conveyor_system_in_a_factory.jpg'),
  // rawpixel.com, CC0
  crm: src('a/ab/Business_agreement_handshake_at_coffee_shop.jpg/500px-Business_agreement_handshake_at_coffee_shop.jpg'),
  // Whoisjohngalt, CC BY-SA 4.0
  admin: src('9/97/Tsugami_CNC_Lathe.jpg/500px-Tsugami_CNC_Lathe.jpg'),
  // Sebastian Hirnschall (planex2d.org), CC BY-SA 4.0
  gear: src('0/0e/Spur_gear_keyed_to_a_stepped_shaft%2C_3D_CAD_model.png/500px-Spur_gear_keyed_to_a_stepped_shaft%2C_3D_CAD_model.png'),
  // Dietmar Rabich, CC BY-SA 4.0
  flange: src('0/07/Haltern_am_See%2C_Silbersee_III%2C_Rohre_--_2025_--_8549.jpg/500px-Haltern_am_See%2C_Silbersee_III%2C_Rohre_--_2025_--_8549.jpg'),
  // Arian petro idea, CC BY-SA 4.0
  valve: src('5/5d/SPLIT_BODY_-_BALL_VALVE_-_3_PIECE_BODY_-_SIDE_ENTRY_-_TRUNNION.jpg/500px-SPLIT_BODY_-_BALL_VALVE_-_3_PIECE_BODY_-_SIDE_ENTRY_-_TRUNNION.jpg'),
};

export const ITEM_PHOTO = { 'Drill Bit 8mm': PHOTOS.drill, 'Hex Bolt M10': PHOTOS.bolt, 'Lathe Insert': PHOTOS.insert };
export const MACHINE_PHOTO = { 'CNC Lathe 2': PHOTOS.cnc, 'Drill Press 5': PHOTOS.drillpress, 'Milling 1': PHOTOS.mill };
export const PRODUCT_PHOTO = { 'Gear Shaft': PHOTOS.gear, 'Flange Plate': PHOTOS.flange, 'Valve Body': PHOTOS.valve };
// Role pictures are cut from the design reference and bundled with the app
export const ROLE_PHOTO = {
  admin: require('./assets/brand/hero.jpg'),
  gate: require('./assets/brand/gate2.jpg'),
  store: require('./assets/brand/store2.jpg'),
  head: require('./assets/brand/head2.jpg'),
  engineer: require('./assets/brand/engineer2.jpg'),
};
