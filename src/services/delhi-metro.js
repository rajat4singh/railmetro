// Complete Delhi Metro Route Finding System
// Exact JavaScript implementation from delhi-metro-source-code.txt

// Complete metro data from the source file
export const metroData = {
  stations: {
    'shaheed_sthal_new_bus_adda': { name: 'Shaheed Sthal (New Bus Adda)', lines: ['Red'], isDMRC: true },
    'hindon_river': { name: 'Hindon River', lines: ['Red'], isDMRC: true },
    'arthala': { name: 'Arthala', lines: ['Red'], isDMRC: true },
    'mohan_nagar': { name: 'Mohan Nagar', lines: ['Red'], isDMRC: true },
    'shyam_park': { name: 'Shyam Park', lines: ['Red'], isDMRC: true },
    'major_mohit_sharma_rajendra_nagar': { name: 'Major Mohit Sharma Rajendra Nagar', lines: ['Red'], isDMRC: true },
    'raj_bagh': { name: 'Raj Bagh', lines: ['Red'], isDMRC: true },
    'shaheed_nagar': { name: 'Shaheed Nagar', lines: ['Red'], isDMRC: true },
    'dilshad_garden': { name: 'Dilshad Garden', lines: ['Red'], isDMRC: true },
    'jhilmil': { name: 'Jhilmil', lines: ['Red'], isDMRC: true },
    'mansarovar_park': { name: 'Mansarovar Park', lines: ['Red'], isDMRC: true },
    'shahdara': { name: 'Shahdara', lines: ['Red'], isDMRC: true },
    'welcome': { name: 'Welcome', lines: ['Red'], isDMRC: true },
    'seelampur': { name: 'Seelampur', lines: ['Red'], isDMRC: true },
    'shastri_park': { name: 'Shastri Park', lines: ['Red'], isDMRC: true },
    'kashmere_gate': { name: 'Kashmere Gate', lines: ['Red', 'Yellow'], isDMRC: true },
    'tis_hazari': { name: 'Tis Hazari', lines: ['Red'], isDMRC: true },
    'pulbangash': { name: 'Pulbangash', lines: ['Red'], isDMRC: true },
    'pratap_nagar': { name: 'Pratap Nagar', lines: ['Red'], isDMRC: true },
    'shastri_nagar': { name: 'Shastri Nagar', lines: ['Red'], isDMRC: true },
    'inderlok': { name: 'Inderlok', lines: ['Red', 'Green'], isDMRC: true },
    'kanhaiya_nagar': { name: 'Kanhaiya Nagar', lines: ['Red'], isDMRC: true },
    'keshav_puram': { name: 'Keshav Puram', lines: ['Red'], isDMRC: true },
    'netaji_subhash_place': { name: 'Netaji Subhash Place', lines: ['Red', 'Pink'], isDMRC: true },
    'kohat_enclave': { name: 'Kohat Enclave', lines: ['Red'], isDMRC: true },
    'pitam_pura': { name: 'Pitam Pura', lines: ['Red'], isDMRC: true },
    'rohini_east': { name: 'Rohini East', lines: ['Red'], isDMRC: true },
    'rohini_west': { name: 'Rohini West', lines: ['Red'], isDMRC: true },
    'rithala': { name: 'Rithala', lines: ['Red'], isDMRC: true },
    'samaypur_badli': { name: 'Samaypur Badli', lines: ['Yellow'], isDMRC: true },
    'rohini_sector_18_19': { name: 'Rohini Sector 18, 19', lines: ['Yellow'], isDMRC: true },
    'haiderpur_badli_mor': { name: 'Haiderpur Badli Mor', lines: ['Yellow'], isDMRC: true },
    'jahangirpuri': { name: 'Jahangirpuri', lines: ['Yellow'], isDMRC: true },
    'adarsh_nagar': { name: 'Adarsh Nagar', lines: ['Yellow'], isDMRC: true },
    'azadpur': { name: 'Azadpur', lines: ['Yellow', 'Pink', 'Magenta'], isDMRC: true },
    'model_town': { name: 'Model Town', lines: ['Yellow'], isDMRC: true },
    'gti_isbt': { name: 'GTB Nagar', lines: ['Yellow'], isDMRC: true },
    'vishwavidyalaya': { name: 'Vishwavidyalaya', lines: ['Yellow'], isDMRC: true },
    'vidhan_sabha': { name: 'Vidhan Sabha', lines: ['Yellow'], isDMRC: true },
    'civil_lines': { name: 'Civil Lines', lines: ['Yellow'], isDMRC: true },
    'chandni_chowk': { name: 'Chandni Chowk', lines: ['Yellow'], isDMRC: true },
    'chawri_bazar': { name: 'Chawri Bazar', lines: ['Yellow'], isDMRC: true },
    'new_delhi': { name: 'New Delhi', lines: ['Yellow', 'AirportExpress'], isDMRC: true },
    'rajiv_chowk': { name: 'Rajiv Chowk', lines: ['Yellow', 'Blue'], isDMRC: true },
    'patel_chowk': { name: 'Patel Chowk', lines: ['Yellow'], isDMRC: true },
    'central_secretariat': { name: 'Central Secretariat', lines: ['Yellow', 'Violet'], isDMRC: true },
    'udyog_bhawan': { name: 'Udyog Bhawan', lines: ['Yellow'], isDMRC: true },
    'lok_kalyan_marg': { name: 'Lok Kalyan Marg', lines: ['Yellow'], isDMRC: true },
    'jor_bagh': { name: 'Jor Bagh', lines: ['Yellow'], isDMRC: true },
    'dilli_haat_ina': { name: 'Dilli Haat - INA', lines: ['Yellow', 'Pink'], isDMRC: true },
    'aiims': { name: 'AIIMS', lines: ['Yellow'], isDMRC: true },
    'green_park': { name: 'Green Park', lines: ['Yellow'], isDMRC: true },
    'hauz_khas': { name: 'Hauz Khas', lines: ['Yellow', 'Magenta'], isDMRC: true },
    'malviya_nagar': { name: 'Malviya Nagar', lines: ['Yellow'], isDMRC: true },
    'saket': { name: 'Saket', lines: ['Yellow'], isDMRC: true },
    'qutab_minar': { name: 'Qutab Minar', lines: ['Yellow'], isDMRC: true },
    'chhatarpur': { name: 'Chhatarpur', lines: ['Yellow'], isDMRC: true },
    'sultanpur': { name: 'Sultanpur', lines: ['Yellow'], isDMRC: true },
    'ghitorni': { name: 'Ghitorni', lines: ['Yellow'], isDMRC: true },
    'arjan_garh': { name: 'Arjan Garh', lines: ['Yellow'], isDMRC: true },
    'guru_dronacharya': { name: 'Guru Dronacharya', lines: ['Yellow'], isDMRC: true },
    'sikandarpur': { name: 'Sikandarpur', lines: ['Yellow', 'Rapid'], isDMRC: true },
    'mg_road': { name: 'MG Road', lines: ['Yellow'], isDMRC: true },
    'iffco_chowk': { name: 'IFFCO Chowk', lines: ['Yellow'], isDMRC: true },
    'millennium_city_centre_gurugram': { name: 'Millennium City Centre Gurugram', lines: ['Yellow'], isDMRC: true },
    'dwarka_sector_21': { name: 'Dwarka Sector 21', lines: ['Blue', 'AirportExpress'], isDMRC: true },
    'dwarka_sector_8': { name: 'Dwarka Sector 8', lines: ['Blue'], isDMRC: true },
    'dwarka_sector_9': { name: 'Dwarka Sector 9', lines: ['Blue'], isDMRC: true },
    'dwarka_sector_10': { name: 'Dwarka Sector 10', lines: ['Blue'], isDMRC: true },
    'dwarka_sector_11': { name: 'Dwarka Sector 11', lines: ['Blue'], isDMRC: true },
    'dwarka_sector_12': { name: 'Dwarka Sector 12', lines: ['Blue'], isDMRC: true },
    'dwarka_sector_13': { name: 'Dwarka Sector 13', lines: ['Blue'], isDMRC: true },
    'dwarka_sector_14': { name: 'Dwarka Sector 14', lines: ['Blue'], isDMRC: true },
    'dwarka': { name: 'Dwarka', lines: ['Blue'], isDMRC: true },
    'dwarka_mor': { name: 'Dwarka Mor', lines: ['Blue'], isDMRC: true },
    'nawada': { name: 'Nawada', lines: ['Blue'], isDMRC: true },
    'uttam_nagar_west': { name: 'Uttam Nagar West', lines: ['Blue'], isDMRC: true },
    'uttam_nagar_east': { name: 'Uttam Nagar East', lines: ['Blue'], isDMRC: true },
    'janakpuri_west': { name: 'Janakpuri West', lines: ['Blue', 'Magenta'], isDMRC: true },
    'janakpuri_east': { name: 'Janakpuri East', lines: ['Blue'], isDMRC: true },
    'tilak_nagar': { name: 'Tilak Nagar', lines: ['Blue'], isDMRC: true },
    'subhash_nagar': { name: 'Subhash Nagar', lines: ['Blue'], isDMRC: true },
    'tagore_garden': { name: 'Tagore Garden', lines: ['Blue'], isDMRC: true },
    'rajouri_garden': { name: 'Rajouri Garden', lines: ['Blue', 'Pink'], isDMRC: true },
    'ramesh_nagar': { name: 'Ramesh Nagar', lines: ['Blue'], isDMRC: true },
    'moti_nagar': { name: 'Moti Nagar', lines: ['Blue'], isDMRC: true },
    'kirti_nagar': { name: 'Kirti Nagar', lines: ['Blue', 'Green', 'GreenBranch'], isDMRC: true },
    'shadipur': { name: 'Shadipur', lines: ['Blue'], isDMRC: true },
    'patel_nagar': { name: 'Patel Nagar', lines: ['Blue'], isDMRC: true },
    'rajendra_place': { name: 'Rajendra Place', lines: ['Blue'], isDMRC: true },
    'karol_bagh': { name: 'Karol Bagh', lines: ['Blue'], isDMRC: true },
    'jhandewalan': { name: 'Jhandewalan', lines: ['Blue'], isDMRC: true },
    'ramakrishna_ashram_marg': { name: 'RK Ashram Marg', lines: ['Blue'], isDMRC: true },
    'barakhamba_road': { name: 'Barakhamba Road', lines: ['Blue'], isDMRC: true },
    'mandi_house': { name: 'Mandi House', lines: ['Blue', 'Violet'], isDMRC: true },
    'supreme_court': { name: 'Supreme Court', lines: ['Blue'], isDMRC: true },
    'indraprastha': { name: 'Indraprastha', lines: ['Blue'], isDMRC: true },
    'yamuna_bank': { name: 'Yamuna Bank', lines: ['Blue'], isDMRC: true },
    'akshardham': { name: 'Akshardham', lines: ['Blue'], isDMRC: true },
    'mayur_vihar_1': { name: 'Mayur Vihar Phase-I', lines: ['Blue', 'Pink'], isDMRC: true },
    'mayur_vihar_extension': { name: 'Mayur Vihar Extension', lines: ['Blue'], isDMRC: true },
    'new_ashok_nagar': { name: 'New Ashok Nagar', lines: ['Blue'], isDMRC: true },
    'noida_sector_15': { name: 'Noida Sector 15', lines: ['Blue'], isDMRC: true },
    'noida_sector_16': { name: 'Noida Sector 16', lines: ['Blue'], isDMRC: true },
    'noida_sector_18': { name: 'Noida Sector 18', lines: ['Blue'], isDMRC: true },
    'botanical_garden': { name: 'Botanical Garden', lines: ['Blue', 'Magenta'], isDMRC: true },
    'golf_course': { name: 'Golf Course', lines: ['Blue'], isDMRC: true },
    'noida_sector_34': { name: 'Noida Sector 34', lines: ['Blue'], isDMRC: true },
    'noida_sector_52': { name: 'Noida Sector 52', lines: ['Blue'], isDMRC: true },
    'noida_sector_61': { name: 'Noida Sector 61', lines: ['Blue'], isDMRC: true },
    'noida_sector_59': { name: 'Noida Sector 59', lines: ['Blue'], isDMRC: true },
    'noida_sector_62': { name: 'Noida Sector 62', lines: ['Blue'], isDMRC: true },
    'noida_electronic_city': { name: 'Noida Electronic City', lines: ['Blue'], isDMRC: true },
    'karkarduma': { name: 'Karkarduma', lines: ['BlueBranch', 'Pink'], isDMRC: true },
    'anand_vihar': { name: 'Anand Vihar', lines: ['BlueBranch'], isDMRC: true },
    'kaushambi': { name: 'Kaushambi', lines: ['BlueBranch'], isDMRC: true },
    'vaishali': { name: 'Vaishali', lines: ['BlueBranch'], isDMRC: true },
    'mundka': { name: 'Mundka', lines: ['Green'], isDMRC: true },
    'ghevra_metro_station': { name: 'Ghevra Metro Station', lines: ['Green'], isDMRC: true },
    'tikri_kalan': { name: 'Tikri Kalan', lines: ['Green'], isDMRC: true },
    'tikri_border': { name: 'Tikri Border', lines: ['Green'], isDMRC: true },
    'pandit_shree_ram_sharma': { name: 'Pandit Shree Ram Sharma', lines: ['Green'], isDMRC: true },
    'bahadurgarh_city': { name: 'Bahadurgarh City', lines: ['Green'], isDMRC: true },
    'brigadier_hoshiar_singh': { name: 'Brigadier Hoshiar Singh', lines: ['Green'], isDMRC: true },
    'satguru_ram_singh_marg': { name: 'Satguru Ram Singh Marg', lines: ['Green'], isDMRC: true },
    'ashok_park_main': { name: 'Ashok Park Main', lines: ['Green'], isDMRC: true },
    'punjabi_bagh': { name: 'Punjabi Bagh', lines: ['Green'], isDMRC: true },
    'shivaji_park': { name: 'Shivaji Park', lines: ['Green'], isDMRC: true },
    'madipur': { name: 'Madipur', lines: ['Green'], isDMRC: true },
    'paschim_vihar_east': { name: 'Paschim Vihar East', lines: ['Green'], isDMRC: true },
    'paschim_vihar_west': { name: 'Paschim Vihar West', lines: ['Green'], isDMRC: true },
    'peeragarhi': { name: 'Peeragarhi', lines: ['Green'], isDMRC: true },
    'udyog_nagar': { name: 'Udyog Nagar', lines: ['Green'], isDMRC: true },
    'maharaja_surajmal_stadium': { name: 'Maharaja Surajmal Stadium', lines: ['Green'], isDMRC: true },
    'nangloi': { name: 'Nangloi', lines: ['Green'], isDMRC: true },
    'nangloi_railway_station': { name: 'Nangloi Railway Station', lines: ['Green'], isDMRC: true },
    'rajdhani_park': { name: 'Rajdhani Park', lines: ['Green'], isDMRC: true },
    'mundka_industrial_area': { name: 'Mundka Industrial Area', lines: ['Green'], isDMRC: true },
    'escorts_mujesar': { name: 'Escorts Mujesar', lines: ['Violet'], isDMRC: true },
    'raja_nahar_singh': { name: 'Raja Nahar Singh', lines: ['Violet'], isDMRC: true },
    'ballabhgarh': { name: 'Ballabhgarh', lines: ['Violet'], isDMRC: true },
    'mohan_estate': { name: 'Mohan Estate', lines: ['Violet'], isDMRC: true },
    'old_faridabad': { name: 'Old Faridabad', lines: ['Violet'], isDMRC: true },
    'neelam_chowk_ajronda': { name: 'Neelam Chowk Ajronda', lines: ['Violet'], isDMRC: true },
    'bata_chowk': { name: 'Bata Chowk', lines: ['Violet'], isDMRC: true },
    'sector_28_faridabad': { name: 'Sector 28 Faridabad', lines: ['Violet'], isDMRC: true },
    'badkal_mor': { name: 'Badkal Mor', lines: ['Violet'], isDMRC: true },
    'old_delhi': { name: 'Old Delhi', lines: ['Violet'], isDMRC: true },
    'jama_masjid': { name: 'Jama Masjid', lines: ['Violet'], isDMRC: true },
    'delhi_gate': { name: 'Delhi Gate', lines: ['Violet'], isDMRC: true },
    'ito': { name: 'ITO', lines: ['Violet'], isDMRC: true },
    'lal_qila': { name: 'Lal Qila', lines: ['Violet'], isDMRC: true },
    'khan_market': { name: 'Khan Market', lines: ['Violet'], isDMRC: true },
    'jawaharlal_nehru_stadium': { name: 'Jawaharlal Nehru Stadium', lines: ['Violet'], isDMRC: true },
    'jangpura': { name: 'Jangpura', lines: ['Violet'], isDMRC: true },
    'lajpat_nagar': { name: 'Lajpat Nagar', lines: ['Violet'], isDMRC: true },
    'moolchand': { name: 'Moolchand', lines: ['Violet'], isDMRC: true },
    'kailash_colony': { name: 'Kailash Colony', lines: ['Violet'], isDMRC: true },
    'nehru_place': { name: 'Nehru Place', lines: ['Violet'], isDMRC: true },
    'kalkaji_mandir': { name: 'Kalkaji Mandir', lines: ['Violet', 'Magenta'], isDMRC: true },
    'govind_puri': { name: 'Govind Puri', lines: ['Violet'], isDMRC: true },
    'harkesh_nagar_okhla': { name: 'Harkesh Nagar Okhla', lines: ['Violet'], isDMRC: true },
    'jasola_apollo': { name: 'Jasola Apollo', lines: ['Violet'], isDMRC: true },
    'sarita_vihar': { name: 'Sarita Vihar', lines: ['Violet'], isDMRC: true },
    'mohan_estate_violet': { name: 'Mohan Estate', lines: ['Violet'], isDMRC: true },
    'tughlakabad': { name: 'Tughlakabad', lines: ['Violet'], isDMRC: true },
    'badarpur_border': { name: 'Badarpur Border', lines: ['Violet'], isDMRC: true },
    'sarai_kale_khan': { name: 'Sarai Kale Khan', lines: ['Violet'], isDMRC: true },
    'mayur_vihar_pocket_1': { name: 'Mayur Vihar Pocket 1', lines: ['Violet'], isDMRC: true },
    'trilokpuri_sanjay_lake': { name: 'Trilokpuri Sanjay Lake', lines: ['Violet'], isDMRC: true },
    'east_vinod_nagar_mayur_vihar_2': { name: 'East Vinod Nagar Mayur Vihar 2', lines: ['Violet'], isDMRC: true },
    'mandawali_west_vinod_nagar': { name: 'Mandawali West Vinod Nagar', lines: ['Violet'], isDMRC: true },
    'ip_extension': { name: 'IP Extension', lines: ['Violet'], isDMRC: true },
    'anand_vihar_isbt': { name: 'Anand Vihar ISBT', lines: ['Violet'], isDMRC: true },
    'karkarduma_court': { name: 'Karkarduma Court', lines: ['Violet'], isDMRC: true },
    'krishna_nagar': { name: 'Krishna Nagar', lines: ['Violet'], isDMRC: true },
    'east_azad_nagar': { name: 'East Azad Nagar', lines: ['Violet'], isDMRC: true },
    'welcome_violet': { name: 'Welcome', lines: ['Violet'], isDMRC: true },
    'jaffrabad': { name: 'Jaffrabad', lines: ['Violet'], isDMRC: true },
    'maujpur_babarpur': { name: 'Maujpur Babarpur', lines: ['Violet'], isDMRC: true },
    'gokulpuri': { name: 'Gokulpuri', lines: ['Violet'], isDMRC: true },
    'johri_enclave': { name: 'Johri Enclave', lines: ['Violet'], isDMRC: true },
    'shiv_vihar': { name: 'Shiv Vihar', lines: ['Violet'], isDMRC: true },
    'majlis_park': { name: 'Majlis Park', lines: ['Pink'], isDMRC: true },
    'durgabai_deshmukh_south_campus': { name: 'Durgabai Deshmukh South Campus', lines: ['Pink'], isDMRC: true },
    'sir_vishweshwaraiah_moti_bagh': { name: 'Sir Vishweshwaraiah Moti Bagh', lines: ['Pink'], isDMRC: true },
    'bhikaji_cama_place': { name: 'Bhikaji Cama Place', lines: ['Pink'], isDMRC: true },
    'sarojini_nagar': { name: 'Sarojini Nagar', lines: ['Pink'], isDMRC: true },
    'south_extension': { name: 'South Extension', lines: ['Pink'], isDMRC: true },
    'lajpat_nagar_pink': { name: 'Lajpat Nagar', lines: ['Pink'], isDMRC: true },
    'vinobapuri': { name: 'Vinobapuri', lines: ['Pink'], isDMRC: true },
    'ashram': { name: 'Ashram', lines: ['Pink'], isDMRC: true },
    'hazrat_nizamuddin': { name: 'Hazrat Nizamuddin', lines: ['Pink'], isDMRC: true },
    'mayur_vihar_pocket_1_pink': { name: 'Mayur Vihar Pocket 1', lines: ['Pink'], isDMRC: true },
    'trilokpuri_sanjay_lake_pink': { name: 'Trilokpuri Sanjay Lake', lines: ['Pink'], isDMRC: true },
    'east_vinod_nagar_mayur_vihar_2_pink': { name: 'East Vinod Nagar Mayur Vihar 2', lines: ['Pink'], isDMRC: true },
    'mandawali_west_vinod_nagar_pink': { name: 'Mandawali West Vinod Nagar', lines: ['Pink'], isDMRC: true },
    'ip_extension_pink': { name: 'IP Extension', lines: ['Pink'], isDMRC: true },
    'anand_vihar_isbt_pink': { name: 'Anand Vihar ISBT', lines: ['Pink'], isDMRC: true },
    'shastri_park_pink': { name: 'Shastri Park', lines: ['Pink'], isDMRC: true },
    'seelampur_pink': { name: 'Seelampur', lines: ['Pink'], isDMRC: true },
    'welcome_pink': { name: 'Welcome', lines: ['Pink'], isDMRC: true },
    'jaffrabad_pink': { name: 'Jaffrabad', lines: ['Pink'], isDMRC: true },
    'maujpur_babarpur_pink': { name: 'Maujpur Babarpur', lines: ['Pink'], isDMRC: true },
    'gokulpuri_pink': { name: 'Gokulpuri', lines: ['Pink'], isDMRC: true },
    'johri_enclave_pink': { name: 'Johri Enclave', lines: ['Pink'], isDMRC: true },
    'shiv_vihar_pink': { name: 'Shiv Vihar', lines: ['Pink'], isDMRC: true },
    'terminal_1_igi_airport': { name: 'Terminal 1 IGI Airport', lines: ['Magenta'], isDMRC: true },
    'shankar_vihar': { name: 'Shankar Vihar', lines: ['Magenta'], isDMRC: true },
    'vasant_vihar': { name: 'Vasant Vihar', lines: ['Magenta'], isDMRC: true },
    'munirka': { name: 'Munirka', lines: ['Magenta'], isDMRC: true },
    'rk_puram': { name: 'RK Puram', lines: ['Magenta'], isDMRC: true },
    'iit_delhi': { name: 'IIT Delhi', lines: ['Magenta'], isDMRC: true },
    'panchsheel_park': { name: 'Panchsheel Park', lines: ['Magenta'], isDMRC: true },
    'chirag_delhi': { name: 'Chirag Delhi', lines: ['Magenta'], isDMRC: true },
    'greater_kailash': { name: 'Greater Kailash', lines: ['Magenta'], isDMRC: true },
    'nehru_enclave': { name: 'Nehru Enclave', lines: ['Magenta'], isDMRC: true },
    'okhla_vihar': { name: 'Okhla Vihar', lines: ['Magenta'], isDMRC: true },
    'jasola_vihar_shaheen_bagh': { name: 'Jasola Vihar Shaheen Bagh', lines: ['Magenta'], isDMRC: true },
    'okhla_bird_sanctuary': { name: 'Okhla Bird Sanctuary', lines: ['Magenta'], isDMRC: true },
    'kalindi_kunj': { name: 'Kalindi Kunj', lines: ['Magenta'], isDMRC: true },
    'okhla_phase_2': { name: 'Okhla Phase 2', lines: ['Magenta'], isDMRC: true },
    'pogo_chowk': { name: 'Pogo Chowk', lines: ['Magenta'], isDMRC: true },
    'okhla_phase_3': { name: 'Okhla Phase 3', lines: ['Magenta'], isDMRC: true },
    'mayur_vihar_phase_3': { name: 'Mayur Vihar Phase 3', lines: ['Magenta'], isDMRC: true },
    'noida_sector_51': { name: 'Noida Sector 51', lines: ['Aqua'], isDMRC: false },
    'noida_sector_50': { name: 'Noida Sector 50', lines: ['Aqua'], isDMRC: false },
    'noida_sector_76': { name: 'Noida Sector 76', lines: ['Aqua'], isDMRC: false },
    'noida_sector_101': { name: 'Noida Sector 101', lines: ['Aqua'], isDMRC: false },
    'noida_sector_81': { name: 'Noida Sector 81', lines: ['Aqua'], isDMRC: false },
    'nsez': { name: 'NSEZ', lines: ['Aqua'], isDMRC: false },
    'noida_sector_83': { name: 'Noida Sector 83', lines: ['Aqua'], isDMRC: false },
    'noida_sector_137': { name: 'Noida Sector 137', lines: ['Aqua'], isDMRC: false },
    'noida_sector_142': { name: 'Noida Sector 142', lines: ['Aqua'], isDMRC: false },
    'noida_sector_143': { name: 'Noida Sector 143', lines: ['Aqua'], isDMRC: false },
    'noida_sector_144': { name: 'Noida Sector 144', lines: ['Aqua'], isDMRC: false },
    'noida_sector_145': { name: 'Noida Sector 145', lines: ['Aqua'], isDMRC: false },
    'noida_sector_146': { name: 'Noida Sector 146', lines: ['Aqua'], isDMRC: false },
    'noida_sector_147': { name: 'Noida Sector 147', lines: ['Aqua'], isDMRC: false },
    'noida_sector_148': { name: 'Noida Sector 148', lines: ['Aqua'], isDMRC: false },
    'knowledge_park_2': { name: 'Knowledge Park 2', lines: ['Aqua'], isDMRC: false },
    'pari_chowk': { name: 'Pari Chowk', lines: ['Aqua'], isDMRC: false },
    'alpha_1': { name: 'Alpha 1', lines: ['Aqua'], isDMRC: false },
    'delta_1': { name: 'Delta 1', lines: ['Aqua'], isDMRC: false },
    'golf_course_extension_1': { name: 'Golf Course Extension 1', lines: ['Aqua'], isDMRC: false },
    'golf_course_extension_2': { name: 'Golf Course Extension 2', lines: ['Aqua'], isDMRC: false },
    'shivaji_stadium': { name: 'Shivaji Stadium', lines: ['AirportExpress'], isDMRC: true },
    'dhaula_kuan': { name: 'Dhaula Kuan', lines: ['AirportExpress'], isDMRC: true },
    'delhi_aerocity': { name: 'Delhi Aerocity', lines: ['AirportExpress'], isDMRC: true },
    'igi_airport_terminal_3': { name: 'IGI Airport Terminal 3', lines: ['AirportExpress'], isDMRC: true },
    'yashobhoomi_dwarka_sector_25': { name: 'Yashobhoomi Dwarka Sector 25', lines: ['AirportExpress'], isDMRC: true },
    'sikandarpur_rapid': { name: 'Sikandarpur', lines: ['Rapid'], isDMRC: false },
    'phase_1': { name: 'Phase 1', lines: ['Rapid'], isDMRC: false },
    'phase_2': { name: 'Phase 2', lines: ['Rapid'], isDMRC: false },
    'phase_3': { name: 'Phase 3', lines: ['Rapid'], isDMRC: false },
    'cyber_city': { name: 'Cyber City', lines: ['Rapid'], isDMRC: false },
    'moulsari_avenue': { name: 'Moulsari Avenue', lines: ['Rapid'], isDMRC: false },
    'belvedere_towers': { name: 'Belvedere Towers', lines: ['Rapid'], isDMRC: false },
    'cyber_park': { name: 'Cyber Park', lines: ['Rapid'], isDMRC: false },
    'sector_53_54': { name: 'Sector 53-54', lines: ['Rapid'], isDMRC: false },
    'sector_55_56': { name: 'Sector 55-56', lines: ['Rapid'], isDMRC: false },
    'sector_42_43': { name: 'Sector 42-43', lines: ['Rapid'], isDMRC: false },
    'najafgarh': { name: 'Najafgarh', lines: ['Grey'], isDMRC: true },
    'dhansa_bus_stand': { name: 'Dhansa Bus Stand', lines: ['Grey'], isDMRC: true },
    'dwarka_sector_1_2': { name: 'Dwarka Sector 1-2', lines: ['Grey'], isDMRC: true },
    'dwarka_sector_5': { name: 'Dwarka Sector 5', lines: ['Grey'], isDMRC: true },
    'dwarka_sector_6': { name: 'Dwarka Sector 6', lines: ['Grey'], isDMRC: true },
    'dwarka_sector_7': { name: 'Dwarka Sector 7', lines: ['Grey'], isDMRC: true }
  },
  lines: {
    'Red': {
      name: 'Red Line',
      stations: ['shaheed_sthal_new_bus_adda', 'hindon_river', 'arthala', 'mohan_nagar', 'shyam_park', 'major_mohit_sharma_rajendra_nagar', 'raj_bagh', 'shaheed_nagar', 'dilshad_garden', 'jhilmil', 'mansarovar_park', 'shahdara', 'welcome', 'seelampur', 'shastri_park', 'kashmere_gate', 'tis_hazari', 'pulbangash', 'pratap_nagar', 'shastri_nagar', 'inderlok', 'kanhaiya_nagar', 'keshav_puram', 'netaji_subhash_place', 'kohat_enclave', 'pitam_pura', 'rohini_east', 'rohini_west', 'rithala'],
      color: '#e41e26',
      terminals: ['shaheed_sthal_new_bus_adda', 'rithala']
    },
    'Yellow': {
      name: 'Yellow Line',
      stations: ['samaypur_badli', 'rohini_sector_18_19', 'haiderpur_badli_mor', 'jahangirpuri', 'adarsh_nagar', 'azadpur', 'model_town', 'gti_isbt', 'vishwavidyalaya', 'vidhan_sabha', 'civil_lines', 'kashmere_gate', 'chandni_chowk', 'chawri_bazar', 'new_delhi', 'rajiv_chowk', 'patel_chowk', 'central_secretariat', 'udyog_bhawan', 'lok_kalyan_marg', 'jor_bagh', 'dilli_haat_ina', 'aiims', 'green_park', 'hauz_khas', 'malviya_nagar', 'saket', 'qutab_minar', 'chhatarpur', 'sultanpur', 'ghitorni', 'arjan_garh', 'guru_dronacharya', 'sikandarpur', 'mg_road', 'iffco_chowk', 'millennium_city_centre_gurugram'],
      color: '#ffed00',
      terminals: ['samaypur_badli', 'millennium_city_centre_gurugram']
    },
    'Blue': {
      name: 'Blue Line',
      stations: ['dwarka_sector_21', 'dwarka_sector_8', 'dwarka_sector_9', 'dwarka_sector_10', 'dwarka_sector_11', 'dwarka_sector_12', 'dwarka_sector_13', 'dwarka_sector_14', 'dwarka', 'dwarka_mor', 'nawada', 'uttam_nagar_west', 'uttam_nagar_east', 'janakpuri_west', 'janakpuri_east', 'tilak_nagar', 'subhash_nagar', 'tagore_garden', 'rajouri_garden', 'ramesh_nagar', 'moti_nagar', 'kirti_nagar', 'shadipur', 'patel_nagar', 'rajendra_place', 'karol_bagh', 'jhandewalan', 'ramakrishna_ashram_marg', 'barakhamba_road', 'rajiv_chowk', 'mandi_house', 'supreme_court', 'indraprastha', 'yamuna_bank', 'akshardham', 'mayur_vihar_1', 'mayur_vihar_extension', 'new_ashok_nagar', 'noida_sector_15', 'noida_sector_16', 'noida_sector_18', 'botanical_garden', 'golf_course', 'noida_sector_34', 'noida_sector_52', 'noida_sector_61', 'noida_sector_59', 'noida_sector_62', 'noida_electronic_city'],
      color: '#004cbb',
      terminals: ['dwarka_sector_21', 'noida_electronic_city']
    },
    'BlueBranch': {
      name: 'Blue Branch Line',
      stations: ['yamuna_bank', 'laxmi_nagar', 'nirman_vihar', 'preet_vihar', 'karkarduma', 'anand_vihar', 'kaushambi', 'vaishali'],
      color: '#004cbb',
      terminals: ['yamuna_bank', 'vaishali']
    },
    'Green': {
      name: 'Green Line',
      stations: ['mundka', 'ghevra_metro_station', 'tikri_kalan', 'tikri_border', 'pandit_shree_ram_sharma', 'bahadurgarh_city', 'brigadier_hoshiar_singh', 'kirti_nagar', 'satguru_ram_singh_marg', 'ashok_park_main', 'punjabi_bagh', 'shivaji_park', 'madipur', 'paschim_vihar_east', 'paschim_vihar_west', 'peeragarhi', 'udyog_nagar', 'maharaja_surajmal_stadium', 'nangloi', 'nangloi_railway_station', 'rajdhani_park', 'mundka_industrial_area', 'inderlok'],
      color: '#00b04f',
      terminals: ['mundka', 'inderlok']
    },
    'GreenBranch': {
      name: 'Green Branch Line',
      stations: ['kirti_nagar', 'satguru_ram_singh_marg', 'ashok_park_main', 'punjabi_bagh', 'shivaji_park', 'madipur', 'paschim_vihar_east', 'paschim_vihar_west', 'peeragarhi', 'udyog_nagar', 'maharaja_surajmal_stadium', 'nangloi', 'nangloi_railway_station', 'rajdhani_park', 'mundka_industrial_area'],
      color: '#00b04f',
      terminals: ['kirti_nagar', 'mundka_industrial_area']
    },
    'Violet': {
      name: 'Violet Line',
      stations: ['escorts_mujesar', 'raja_nahar_singh', 'ballabhgarh', 'mohan_estate', 'old_faridabad', 'neelam_chowk_ajronda', 'bata_chowk', 'sector_28_faridabad', 'badkal_mor', 'old_delhi', 'jama_masjid', 'delhi_gate', 'ito', 'lal_qila', 'central_secretariat', 'khan_market', 'jawaharlal_nehru_stadium', 'jangpura', 'lajpat_nagar', 'moolchand', 'kailash_colony', 'nehru_place', 'kalkaji_mandir', 'govind_puri', 'harkesh_nagar_okhla', 'jasola_apollo', 'sarita_vihar', 'mohan_estate_violet', 'tughlakabad', 'badarpur_border', 'sarai_kale_khan', 'mayur_vihar_pocket_1', 'trilokpuri_sanjay_lake', 'east_vinod_nagar_mayur_vihar_2', 'mandawali_west_vinod_nagar', 'ip_extension', 'anand_vihar_isbt', 'karkarduma_court', 'krishna_nagar', 'east_azad_nagar', 'welcome_violet', 'jaffrabad', 'maujpur_babarpur', 'gokulpuri', 'johri_enclave', 'shiv_vihar', 'mandi_house'],
      color: '#9966cc',
      terminals: ['escorts_mujesar', 'shiv_vihar']
    },
    'Pink': {
      name: 'Pink Line',
      stations: ['majlis_park', 'azadpur', 'shalimar_bagh', 'netaji_subhash_place', 'shakurpur', 'punjabi_bagh_west', 'esi_hospital', 'rajouri_garden', 'mayapuri', 'naraina_vihar', 'delhi_cantt', 'durgabai_deshmukh_south_campus', 'sir_vishweshwaraiah_moti_bagh', 'bhikaji_cama_place', 'sarojini_nagar', 'dilli_haat_ina', 'south_extension', 'lajpat_nagar_pink', 'vinobapuri', 'ashram', 'hazrat_nizamuddin', 'mayur_vihar_1', 'mayur_vihar_pocket_1_pink', 'trilokpuri_sanjay_lake_pink', 'east_vinod_nagar_mayur_vihar_2_pink', 'mandawali_west_vinod_nagar_pink', 'ip_extension_pink', 'anand_vihar_isbt_pink', 'karkarduma', 'shastri_park_pink', 'seelampur_pink', 'welcome_pink', 'jaffrabad_pink', 'maujpur_babarpur_pink', 'gokulpuri_pink', 'johri_enclave_pink', 'shiv_vihar_pink'],
      color: '#e91e63',
      terminals: ['majlis_park', 'shiv_vihar_pink']
    },
    'Magenta': {
      name: 'Magenta Line',
      stations: ['terminal_1_igi_airport', 'shankar_vihar', 'vasant_vihar', 'munirka', 'rk_puram', 'iit_delhi', 'hauz_khas', 'panchsheel_park', 'chirag_delhi', 'greater_kailash', 'nehru_enclave', 'kalkaji_mandir', 'okhla_vihar', 'jasola_vihar_shaheen_bagh', 'okhla_bird_sanctuary', 'kalindi_kunj', 'okhla_phase_2', 'pogo_chowk', 'okhla_phase_3', 'mayur_vihar_phase_3', 'botanical_garden', 'janakpuri_west'],
      color: '#ff00ff',
      terminals: ['terminal_1_igi_airport', 'janakpuri_west']
    },
    'Grey': {
      name: 'Grey Line',
      stations: ['najafgarh', 'dhansa_bus_stand', 'dwarka_sector_1_2', 'dwarka_sector_5', 'dwarka_sector_6', 'dwarka_sector_7', 'dwarka_sector_8'],
      color: '#808080',
      terminals: ['najafgarh', 'dwarka_sector_8']
    },
    'AirportExpress': {
      name: 'Airport Express Line',
      stations: ['new_delhi', 'shivaji_stadium', 'dhaula_kuan', 'delhi_aerocity', 'igi_airport_terminal_3', 'dwarka_sector_21', 'yashobhoomi_dwarka_sector_25'],
      color: '#f7941d',
      terminals: ['new_delhi', 'yashobhoomi_dwarka_sector_25']
    },
    'Aqua': {
      name: 'Aqua Line',
      stations: ['noida_sector_51', 'noida_sector_50', 'noida_sector_76', 'noida_sector_101', 'noida_sector_81', 'nsez', 'noida_sector_83', 'noida_sector_137', 'noida_sector_142', 'noida_sector_143', 'noida_sector_144', 'noida_sector_145', 'noida_sector_146', 'noida_sector_147', 'noida_sector_148', 'knowledge_park_2', 'pari_chowk', 'alpha_1', 'delta_1', 'golf_course_extension_1', 'golf_course_extension_2'],
      color: '#00d4aa',
      terminals: ['noida_sector_51', 'golf_course_extension_2']
    },
    'Rapid': {
      name: 'Rapid Metro',
      stations: ['sikandarpur_rapid', 'phase_1', 'phase_2', 'phase_3', 'cyber_city', 'moulsari_avenue', 'belvedere_towers', 'cyber_park', 'sector_53_54', 'sector_55_56', 'sector_42_43'],
      color: '#ffb347',
      terminals: ['sikandarpur_rapid', 'sector_42_43']
    }
  }
};

// Helper functions from the source file
export function getStationById(stationId) {
  return metroData.stations[stationId] || null;
}

export function getLineByName(lineName) {
  return metroData.lines[lineName] || null;
}

export function getStationIdFromName(stationName) {
  for (const [id, station] of Object.entries(metroData.stations)) {
    if (station.name.toLowerCase() === stationName.toLowerCase()) {
      return id;
    }
  }
  return null;
}

export function getLineColor(lineName) {
  const line = getLineByName(lineName);
  return line?.color || '#757575';
}

export function getLineTerminals(lineName) {
  const line = getLineByName(lineName);
  if (!line || !line.terminals || line.terminals.length < 2) return null;
  
  return {
    start: line.terminals[0],
    end: line.terminals[1]
  };
}

export function getDirection(lineName, fromStationId, toStationId) {
  const line = getLineByName(lineName);
  if (!line || !line.stations) return '';
  
  const fromIndex = line.stations.indexOf(fromStationId);
  const toIndex = line.stations.indexOf(toStationId);
  
  if (fromIndex === -1 || toIndex === -1) return '';
  
  const terminals = getLineTerminals(lineName);
  if (!terminals) return '';
  
  const startStation = getStationById(terminals.start);
  const endStation = getStationById(terminals.end);
  
  if (toIndex > fromIndex) {
    return `towards ${endStation?.name || 'End'}`;
  } else {
    return `towards ${startStation?.name || 'Start'}`;
  }
}

// Airport Express fare calculation
function calculateAirportExpressFare(path) {
  const airportExpressFares = {
    'new_delhi': {
      'new_delhi': 11,
      'shivaji_stadium': 21,
      'dhaula_kuan': 43,
      'delhi_aerocity': 54,
      'igi_airport_terminal_3': 64,
      'dwarka_sector_21': 64,
      'yashobhoomi_dwarka_sector_25': 75
    },
    'shivaji_stadium': {
      'new_delhi': 21,
      'shivaji_stadium': 11,
      'dhaula_kuan': 21,
      'delhi_aerocity': 32,
      'igi_airport_terminal_3': 54,
      'dwarka_sector_21': 64,
      'yashobhoomi_dwarka_sector_25': 75
    },
    'dhaula_kuan': {
      'new_delhi': 43,
      'shivaji_stadium': 21,
      'dhaula_kuan': 11,
      'delhi_aerocity': 21,
      'igi_airport_terminal_3': 32,
      'dwarka_sector_21': 54,
      'yashobhoomi_dwarka_sector_25': 64
    },
    'delhi_aerocity': {
      'new_delhi': 54,
      'shivaji_stadium': 32,
      'dhaula_kuan': 21,
      'delhi_aerocity': 11,
      'igi_airport_terminal_3': 21,
      'dwarka_sector_21': 32,
      'yashobhoomi_dwarka_sector_25': 43
    },
    'igi_airport_terminal_3': {
      'new_delhi': 64,
      'shivaji_stadium': 54,
      'dhaula_kuan': 32,
      'delhi_aerocity': 21,
      'igi_airport_terminal_3': 11,
      'dwarka_sector_21': 21,
      'yashobhoomi_dwarka_sector_25': 32
    },
    'dwarka_sector_21': {
      'new_delhi': 64,
      'shivaji_stadium': 64,
      'dhaula_kuan': 54,
      'delhi_aerocity': 32,
      'igi_airport_terminal_3': 21,
      'dwarka_sector_21': 11,
      'yashobhoomi_dwarka_sector_25': 21
    },
    'yashobhoomi_dwarka_sector_25': {
      'new_delhi': 75,
      'shivaji_stadium': 75,
      'dhaula_kuan': 64,
      'delhi_aerocity': 43,
      'igi_airport_terminal_3': 32,
      'dwarka_sector_21': 21,
      'yashobhoomi_dwarka_sector_25': 11
    }
  };
  
  // Find Airport Express stations in the path
  const airportStations = [];
  for (const step of path) {
    if (step.lineUsed === 'AirportExpress' && airportExpressFares[step.stationId]) {
      airportStations.push(step.stationId);
    }
  }
  
  // If we have Airport Express stations, calculate fare from first to last
  if (airportStations.length >= 2) {
    const firstStation = airportStations[0];
    const lastStation = airportStations[airportStations.length - 1];
    return airportExpressFares[firstStation]?.[lastStation] || 64;
  }
  
  return 64; // Default Airport Express fare
}

// Main fare calculation function
export function calculateFare(path, actualDistance) {
  let dmrcHopCount = 0;
  let includesAqua = false;
  let includesAirport = false;
  const uniqueDmrcHops = new Set();
  
  if (!path || path.length <= 1) {
    return { fare: 0, includesAqua: false, includesAirport: false };
  }
  
  for (let i = 1; i < path.length; i++) {
    const currentStep = path[i];
    const prevStep = path[i - 1];
    
    if (currentStep.lineUsed === 'Walk') continue;
    
    const currentStationInfo = getStationById(currentStep.stationId);
    const prevStationInfo = getStationById(prevStep.stationId);
    const prevActionWasWalk = prevStep?.lineUsed === 'Walk';
    
    if (currentStationInfo && prevStationInfo && 
        currentStationInfo.isDMRC && prevStationInfo.isDMRC && 
        !prevActionWasWalk) {
      const hopId = [prevStep.stationId, currentStep.stationId].sort().join('-');
      if (!uniqueDmrcHops.has(hopId)) {
        uniqueDmrcHops.add(hopId);
        if (currentStep.lineUsed === 'AirportExpress') {
          includesAirport = true;
        }
      }
    }
    
    if ((currentStationInfo && !currentStationInfo.isDMRC && currentStationInfo.lines?.includes('Aqua')) ||
        (prevStationInfo && !prevStationInfo.isDMRC && prevStationInfo.lines?.includes('Aqua'))) {
      includesAqua = true;
    }
    
    if (currentStationInfo && currentStationInfo.lines?.includes('AirportExpress')) {
      includesAirport = true;
    }
  }
  
  dmrcHopCount = uniqueDmrcHops.size;
  
  // Use actual distance if provided, otherwise estimate
  const estimatedDistance = actualDistance || (dmrcHopCount * 1.5);
  
  let fare = 0;
  if (includesAirport) {
    fare = calculateAirportExpressFare(path);
  } else if (dmrcHopCount > 0) {
    // DMRC Fare Chart (Mon-Sat rates)
    if (estimatedDistance <= 2) fare = 11;
    else if (estimatedDistance <= 5) fare = 21;
    else if (estimatedDistance <= 12) fare = 32;
    else if (estimatedDistance <= 21) fare = 43;
    else if (estimatedDistance <= 32) fare = 54;
    else fare = 64;
  } else if (!includesAqua && path.filter(s => s.lineUsed !== 'Walk').length > 1) {
    fare = 11; // Minimum fare
  } else if (includesAqua && dmrcHopCount === 0) {
    fare = 0;
  }
  
  return { fare, includesAqua, includesAirport };
}

// Calculate distance based on hops, walks, and skywalks
export function calculateDistance(hops, walks, skywalks) {
  const hopDistance = hops * 1.2; // Average 1.2 km per hop
  const walkDistance = walks * 0.5; // Average 0.5 km per walk
  const skywalkDistance = skywalks * 0.3; // Average 0.3 km per skywalk
  return Math.round((hopDistance + walkDistance + skywalkDistance) * 10) / 10;
}

// Count interchanges and walks in a path
export function countInterchanges(path) {
  let interchanges = 0;
  let walks = 0;
  
  for (let i = 1; i < path.length; i++) {
    const prevLine = path[i - 1].lineUsed;
    const currentLine = path[i].lineUsed;
    
    if (currentLine === 'Walk') {
      walks++;
    } else if (prevLine && currentLine && prevLine !== currentLine && prevLine !== 'Walk') {
      interchanges++;
    }
  }
  
  return { interchanges, walks };
}

// Main route finding function using Dijkstra's algorithm
export function findShortestRoute(sourceId, destinationId) {
  if (sourceId === destinationId) {
    return {
      path: [{ stationId: sourceId, lineUsed: null }],
      stations: 1,
      interchanges: 0,
      walks: 0,
      fare: 0,
      includesAqua: false,
      includesAirport: false,
      time: 0,
      distance: '0.0 km'
    };
  }

  const sourceStation = getStationById(sourceId);
  const destinationStation = getStationById(destinationId);
  
  if (!sourceStation || !destinationStation) {
    return null;
  }

  // Priority queue for Dijkstra's algorithm
  const queue = [];
  
  const visited = new Set();
  const costs = new Map();
  
  // Initialize with source station
  queue.push({
    stationId: sourceId,
    cost: 0,
    path: [{ stationId: sourceId, lineUsed: null }],
    hops: 0,
    walks: 0,
    skywalks: 0
  });
  
  costs.set(sourceId, 0);
  
  while (queue.length > 0) {
    // Sort queue by cost (Dijkstra's algorithm)
    queue.sort((a, b) => a.cost - b.cost);
    const current = queue.shift();
    
    if (visited.has(current.stationId)) continue;
    visited.add(current.stationId);
    
    if (current.stationId === destinationId) {
      const { interchanges, walks } = countInterchanges(current.path);
      const distance = calculateDistance(current.hops, current.walks, current.skywalks);
      const fareInfo = calculateFare(current.path, distance);
      
      // Calculate time: 2 min per hop + 3 min per interchange + 5 min per walk
      const time = (current.hops * 2) + (interchanges * 3) + (walks * 5);
      
      return {
        path: current.path,
        stations: current.path.length,
        interchanges,
        walks,
        fare: fareInfo.fare,
        includesAqua: fareInfo.includesAqua,
        includesAirport: fareInfo.includesAirport,
        time,
        distance: `${distance} km`
      };
    }
    
    const currentStation = getStationById(current.stationId);
    if (!currentStation) continue;
    
    // Explore all lines this station is on
    for (const lineName of currentStation.lines) {
      const line = getLineByName(lineName);
      if (!line || !line.stations) continue;
      
      const currentIndex = line.stations.indexOf(current.stationId);
      if (currentIndex === -1) continue;
      
      // Check adjacent stations on this line
      const adjacentIndices = [currentIndex - 1, currentIndex + 1];
      
      for (const adjIndex of adjacentIndices) {
        if (adjIndex < 0 || adjIndex >= line.stations.length) continue;
        
        const nextStationId = line.stations[adjIndex];
        if (visited.has(nextStationId)) continue;
        
        const newCost = current.cost + 1;
        const existingCost = costs.get(nextStationId);
        
        if (existingCost === undefined || newCost < existingCost) {
          costs.set(nextStationId, newCost);
          
          queue.push({
            stationId: nextStationId,
            cost: newCost,
            path: [...current.path, { stationId: nextStationId, lineUsed: lineName }],
            hops: current.hops + 1,
            walks: current.walks,
            skywalks: current.skywalks
          });
        }
      }
    }
    
    // Add walk connections for interchange stations
    const walkConnections = getWalkConnections(current.stationId);
    for (const walkConnection of walkConnections) {
      if (visited.has(walkConnection.stationId)) continue;
      
      const walkCost = walkConnection.isSkywalk ? 3 : 5; // Skywalks are faster
      const newCost = current.cost + walkCost;
      const existingCost = costs.get(walkConnection.stationId);
      
      if (existingCost === undefined || newCost < existingCost) {
        costs.set(walkConnection.stationId, newCost);
        
        queue.push({
          stationId: walkConnection.stationId,
          cost: newCost,
          path: [...current.path, 
            { stationId: walkConnection.stationId, lineUsed: 'Walk' },
            { stationId: walkConnection.stationId, lineUsed: walkConnection.targetLine }
          ],
          hops: current.hops,
          walks: walkConnection.isSkywalk ? current.walks : current.walks + 1,
          skywalks: walkConnection.isSkywalk ? current.skywalks + 1 : current.skywalks
        });
      }
    }
  }
  
  return null; // No route found
}

// Walk connections between stations (interchanges)
function getWalkConnections(stationId) {
  const walkMap = {
    'kashmere_gate': [
      { stationId: 'kashmere_gate', targetLine: 'Yellow', isSkywalk: true }
    ],
    'rajiv_chowk': [
      { stationId: 'rajiv_chowk', targetLine: 'Blue', isSkywalk: true }
    ],
    'central_secretariat': [
      { stationId: 'central_secretariat', targetLine: 'Violet', isSkywalk: true }
    ],
    'mandi_house': [
      { stationId: 'mandi_house', targetLine: 'Violet', isSkywalk: true }
    ],
    'inderlok': [
      { stationId: 'inderlok', targetLine: 'Green', isSkywalk: false }
    ],
    'netaji_subhash_place': [
      { stationId: 'netaji_subhash_place', targetLine: 'Pink', isSkywalk: false }
    ],
    'dilli_haat_ina': [
      { stationId: 'dilli_haat_ina', targetLine: 'Pink', isSkywalk: false }
    ],
    'hauz_khas': [
      { stationId: 'hauz_khas', targetLine: 'Magenta', isSkywalk: false }
    ],
    'janakpuri_west': [
      { stationId: 'janakpuri_west', targetLine: 'Magenta', isSkywalk: false }
    ],
    'botanical_garden': [
      { stationId: 'botanical_garden', targetLine: 'Magenta', isSkywalk: false }
    ],
    'kalkaji_mandir': [
      { stationId: 'kalkaji_mandir', targetLine: 'Magenta', isSkywalk: false }
    ],
    'azadpur': [
      { stationId: 'azadpur', targetLine: 'Pink', isSkywalk: false },
      { stationId: 'azadpur', targetLine: 'Magenta', isSkywalk: false }
    ],
    'rajouri_garden': [
      { stationId: 'rajouri_garden', targetLine: 'Pink', isSkywalk: false }
    ],
    'mayur_vihar_1': [
      { stationId: 'mayur_vihar_1', targetLine: 'Pink', isSkywalk: false }
    ],
    'karkarduma': [
      { stationId: 'karkarduma', targetLine: 'Pink', isSkywalk: false }
    ],
    'kirti_nagar': [
      { stationId: 'kirti_nagar', targetLine: 'Green', isSkywalk: false },
      { stationId: 'kirti_nagar', targetLine: 'GreenBranch', isSkywalk: false }
    ],
    'dwarka_sector_21': [
      { stationId: 'dwarka_sector_21', targetLine: 'AirportExpress', isSkywalk: true }
    ],
    'new_delhi': [
      { stationId: 'new_delhi', targetLine: 'AirportExpress', isSkywalk: true }
    ],
    'sikandarpur': [
      { stationId: 'sikandarpur_rapid', targetLine: 'Rapid', isSkywalk: false }
    ]
  };
  
  return walkMap[stationId] || [];
}

// Helper functions for UI
export function getAllStations() {
  return Object.entries(metroData.stations).map(([id, station]) => ({
    id,
    name: station.name,
    lines: station.lines
  }));
}

export function getAllLines() {
  return Object.entries(metroData.lines).map(([id, line]) => ({
    id,
    name: line.name,
    color: line.color,
    stations: line.stations
  }));
}

export function formatRouteForUI(routeResult) {
  if (!routeResult || !routeResult.path) return null;
  
  const steps = [];
  let currentLine = null;
  let stationsOnCurrentLine = [];
  
  for (let i = 0; i < routeResult.path.length; i++) {
    const step = routeResult.path[i];
    const station = getStationById(step.stationId);
    
    if (!station) continue;
    
    if (step.lineUsed === 'Walk') {
      if (stationsOnCurrentLine.length > 0) {
        steps.push({
          type: 'metro',
          line: currentLine,
          stations: [...stationsOnCurrentLine],
          direction: getDirection(currentLine, stationsOnCurrentLine[0].id, stationsOnCurrentLine[stationsOnCurrentLine.length - 1].id)
        });
        stationsOnCurrentLine = [];
      }
      
      steps.push({
        type: 'walk',
        from: station.name,
        to: i + 1 < routeResult.path.length ? getStationById(routeResult.path[i + 1].stationId)?.name : station.name
      });
      currentLine = null;
    } else if (step.lineUsed !== currentLine) {
      if (stationsOnCurrentLine.length > 0) {
        steps.push({
          type: 'metro',
          line: currentLine,
          stations: [...stationsOnCurrentLine],
          direction: getDirection(currentLine, stationsOnCurrentLine[0].id, stationsOnCurrentLine[stationsOnCurrentLine.length - 1].id)
        });
      }
      
      currentLine = step.lineUsed;
      stationsOnCurrentLine = [{ id: step.stationId, name: station.name }];
    } else {
      stationsOnCurrentLine.push({ id: step.stationId, name: station.name });
    }
  }
  
  if (stationsOnCurrentLine.length > 0) {
    steps.push({
      type: 'metro',
      line: currentLine,
      stations: [...stationsOnCurrentLine],
      direction: getDirection(currentLine, stationsOnCurrentLine[0].id, stationsOnCurrentLine[stationsOnCurrentLine.length - 1].id)
    });
  }
  
  return {
    ...routeResult,
    steps
  };
}

// Compatibility function for existing UI
export function findRoute(fromStationName, toStationName) {
  const fromId = getStationIdFromName(fromStationName);
  const toId = getStationIdFromName(toStationName);
  
  if (!fromId || !toId) {
    return null;
  }
  
  return findShortestRoute(fromId, toId);
}

// Helper function to get station by name
export function getStationByName(stationName) {
  const stationId = getStationIdFromName(stationName);
  return stationId ? getStationById(stationId) : null;
}