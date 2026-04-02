/* =========================================================
   BUET Iftar Event Memories Dashboard — app.js
   ========================================================= */

// ⚠️ PASTE YOUR GOOGLE APPS SCRIPT WEB APP URL HERE
// Instructions are provided in the walkthrough on how to generate this URL.
const APPS_SCRIPT_URL = "";

/* ── Yearly Memories Data ─────────────────────────────── */
const YEARLY_DATA = {
    "2026": {
        year: "2026",
        arrangedBy: "অমিত্রাক্ষর’২১",
        totalHeadcount: 4600,
        totalAmount: 2200000,
        donations: [
            {
                        "name": "Graduate Club",
                        "amount": 200000.0
            },
            {
                        "name": "Tanveer Ehsanur Rahman Bhai Drinks",
                        "amount": 135360.0
            },
            {
                        "name": "Mustafa Sir",
                        "amount": 100000.0
            },
            {
                        "name": "Foysal(R)",
                        "amount": 100000.0
            },
            {
                        "name": "Graduate Club",
                        "amount": 100000.0
            },
            {
                        "name": "Ankur Foundation",
                        "amount": 50000.0
            },
            
            {
                        "name": "Dphe",
                        "amount": 44600.0
            },
            {
                        "name": "Graduate Club",
                        "amount": 40000.0
            },
            {
                        "name": "Ashraful Hannan Porag",
                        "amount": 36000.0
            },
            {
                        "name": "IEB",
                        "amount": 30000.0
            },
            {
                        "name": "Monjur Jabir Bhai Intel",
                        "amount": 26000.0
            },
            {
                        "name": "Confidence Group",
                        "amount": 25000.0
            },
            {
                        "name": "Apar Bhai Acs",
                        "amount": 20000.0
            },
            {
                        "name": "Shohag Bhai",
                        "amount": 20000.0
            },
            {
                        "name": "Fakhrul Sir Nce",
                        "amount": 20000.0
            },
            {
                        "name": "Shahad Ishraq Vai",
                        "amount": 15000.0
            },
            {
                        "name": "Kazi Farm Er Ps",
                        "amount": 15000.0
            },
            {
                        "name": "মির্জা নুর আহমদ +ওনার সাথে ৪ জন ফ্রেন্ড। 1) Engr. Keramot Ali2) Engr. Ali Haider 3) Engr. Mostafizur Rahman Ranju 4) Archi Shamim Ahsan Mohiuddin.",
                        "amount": 14000.0
            },
            {
                        "name": "Jafrey Bhai",
                        "amount": 12400.0
            },
            {
                        "name": "Caesar Bhai",
                        "amount": 12400.0
            },
            {
                        "name": "Israt Maherin Joya Apu Usa",
                        "amount": 12000.0
            },
            {
                        "name": "Shakhwat Uncle (Ceo, Neural Semicon)",
                        "amount": 10200.0
            },
            {
                        "name": "Alim Ir Bahar Ripon",
                        "amount": 10200.0
            },
            {
                        "name": "Shaneowas Arefin 98 Batch",
                        "amount": 10185.0
            },
            {
                        "name": "Juju Bhai",
                        "amount": 10000.0
            },
            {
                        "name": "Rashed 05",
                        "amount": 10000.0
            },
            {
                        "name": "Mehbub 05",
                        "amount": 10000.0
            },
            {
                        "name": "Ashraful 85",
                        "amount": 10000.0
            },
            {
                        "name": "Jakaria Jalal Bhai (4P)",
                        "amount": 10000.0
            },
            {
                        "name": "Masud Parvez Aci Team (6 Person)1. Masud Che '06,  013350948222. Mahadi'063. Abid' 064. Ragib Shahriar'15 , 015213003335. Sourav Bikash Majumder '18, 016230619146. Raid Hasan'11 , 017172844387. Golam Kabir'11 , 01744756321",
                        "amount": 10000.0
            },
            {
                        "name": "Md. Moazzem Hossain",
                        "amount": 10000.0
            },
            {
                        "name": "মিলজার ভাই",
                        "amount": 10000.0
            },
            {
                        "name": "Anonymous M",
                        "amount": 10000.0
            },
            {
                        "name": "Reshad Bhai",
                        "amount": 10000.0
            },
            {
                        "name": "Shahid Al Arif",
                        "amount": 10000.0
            },
            {
                        "name": "Teachers Association",
                        "amount": 10000.0
            },
            {
                        "name": "Wali Bhai",
                        "amount": 10000.0
            },
            {
                        "name": "শাহ মো. ফয়সাল বিন রহমান",
                        "amount": 10000.0
            },
            {
                        "name": "Titas Gasisrat Jahansayedul Hasanhasan Sir -87 Khorshed Alam -97 + Driver Murad Sirnurunnobi Siranisur Rahman Sirrasel Sirmominul Islam -03",
                        "amount": 9500.0
            },
            {
                        "name": "Me Faculty  1. Shahreen Mam 3. Bappy Sir2. Toufique Sir 4. Monjur Sir",
                        "amount": 9000.0
            },
            {
                        "name": "Tarikul Bhai Dpdc",
                        "amount": 9000.0
            },
            {
                        "name": "Samin Rashid Er Dada+ Unknown",
                        "amount": 6000.0
            },
            {
                        "name": "Lutfor Sir",
                        "amount": 6000.0
            },
            {
                        "name": "Rafid Rahman- Name 09",
                        "amount": 5125.0
            },
            {
                        "name": "Kamrul Ahsan",
                        "amount": 5097.0
            },
            {
                        "name": "Alamgir 85",
                        "amount": 5000.0
            },
            {
                        "name": "Ashraf Bhai",
                        "amount": 5000.0
            },
            {
                        "name": "Shipon Vai-Eee-19",
                        "amount": 5000.0
            },
            {
                        "name": "Sharmina Reza Aba  Apu",
                        "amount": 5000.0
            },
            {
                        "name": "Sazzad Sir",
                        "amount": 5000.0
            },
            {
                        "name": "Munir Haque Bhai",
                        "amount": 5000.0
            },
            {
                        "name": "Reza Bhai",
                        "amount": 5000.0
            },
            {
                        "name": "Rajuk Saddam Bhai",
                        "amount": 5000.0
            },
            {
                        "name": "Faysal Shuvo Bhai",
                        "amount": 5000.0
            },
            {
                        "name": "Khejur Sell",
                        "amount": 4200.0
            },
            {
                        "name": "Tanveer Ehsanur Rahman",
                        "amount": 4000.0
            },
            {
                        "name": "Mme Fac( H. M. Mamun Al Rashed Aminul Islam Fahmida Gulshan ) 1St To Come",
                        "amount": 4000.0
            },
            {
                        "name": "Name Faculty",
                        "amount": 4000.0
            },
            {
                        "name": "Interval 18",
                        "amount": 3450.0
            },
            {
                        "name": "Syeda Kaniz Rova",
                        "amount": 3100.0
            },
            {
                        "name": "Tanjima Maam (Dept Head) Cse",
                        "amount": 3000.0
            },
            {
                        "name": "From Kamruzzaman Vai-Abul Khair Steel",
                        "amount": 2045.0
            },
            {
                        "name": "Forkan Sir Eee",
                        "amount": 2000.0
            },
            {
                        "name": "Shariat Rahman",
                        "amount": 2000.0
            },
            {
                        "name": "Mahfuza Apu",
                        "amount": 2000.0
            },
            {
                        "name": "Amir Sohel Safin Islam",
                        "amount": 2000.0
            },
            {
                        "name": "Mostafa Sir -2K",
                        "amount": 2000.0
            },
            {
                        "name": "Golam Rabbi",
                        "amount": 1500.0
            },
            {
                        "name": "Mohiuddin Khaled",
                        "amount": 1500.0
            },
            {
                        "name": "Pranto Sir-Cse",
                        "amount": 1500.0
            },
            {
                        "name": "Tasnia Akhter Zerin",
                        "amount": 1025.0
            },
            {
                        "name": "Yasir Arafat Sir Eee",
                        "amount": 1000.0
            },
            {
                        "name": "Kamrul 05 Ce",
                        "amount": 1000.0
            },
            {
                        "name": "Mizan Wre 05",
                        "amount": 1000.0
            },
            {
                        "name": "Amanat Sir Civil",
                        "amount": 1000.0
            },
            {
                        "name": "Tahsin Reza Sir Civil",
                        "amount": 1000.0
            },
            {
                        "name": "Akjon Alumni Civil",
                        "amount": 1000.0
            },
            {
                        "name": "Shafat Bhai",
                        "amount": 1000.0
            },
            {
                        "name": "Aminur Bhai",
                        "amount": 1000.0
            },
            {
                        "name": "Jawad Al Ratun Bhai - Pdb",
                        "amount": 1000.0
            },
            {
                        "name": "Md. Raiful Islam Sir Wre",
                        "amount": 1000.0
            },
            {
                        "name": "Dr Ataur Rahman Sir Wre",
                        "amount": 1000.0
            },
            {
                        "name": "Aabeer Kumar Sir Wre",
                        "amount": 1000.0
            },
            {
                        "name": "Shadman Shariar Sir Wre",
                        "amount": 1000.0
            },
            {
                        "name": "Mahin Mobarrat Sir Wre",
                        "amount": 1000.0
            },
            {
                        "name": "Tasmiah Ahsan Sir Wre",
                        "amount": 1000.0
            },
            {
                        "name": "Hasan Siddique Mithul",
                        "amount": 1000.0
            },
            {
                        "name": "Nur",
                        "amount": 1000.0
            },
            {
                        "name": "Eak Sir Che",
                        "amount": 1000.0
            },
            {
                        "name": "Iftekhar",
                        "amount": 1000.0
            },
            {
                        "name": "Shattik Sir -Cse",
                        "amount": 1000.0
            },
            {
                        "name": "Shojib Sir -Cse",
                        "amount": 1000.0
            },
            {
                        "name": "Nafis Tahmid Cse",
                        "amount": 1000.0
            }
],
        volunteers: [
            "Antor",
            "Md Salehin Islam",
            "S.M.Seaum",
            "Zubaer",
            "Ahnaf Hasan",
            "Md. Akbar Ali",
            "Abu Al Raihan",
            "Rakib",
            "Fahim",
            "Sadrul",
            "Abdullah",
            "Rk Emon",
            "Badhon",
            "Asibur Rahman Rakib",
            "Mushfiq",
            "Zuhayer Fahim",
            "Tofa",
            "Md. Atikur Rahman",
            "Shawon",
            "Amzad",
            "Arjun Deb Ricky",
            "Kazi Ashfaque Hossain",
            "Afnan Sami Arian",
            "Md. Zaim Sharker",
            "Abdullah-Al-Maruf",
            "Md. Rafi",
            "Md. Ashraful Islam Antu",
            "Mahmudur Rahman Tasin",
            "Shihab Shadman Rahi",
            "Hayat",
            "Md. Omar Saad Ahnaf",
            "Md. Farhan Sadiq Shakib",
            "Md. Arof Shahriyar",
            "Shaikh Mohammad Oais",
            "Rifat",
            "Anindya",
            "Antor",
            "Talha Siddik",
            "Adib Ferdous",
            "Fahim Ashhab Jisan",
            "Partho",
            "Nazmus Sakib Nipun",
            "Akash Kanti Biswash",
            "Md. Shihab Uddin",
            "Nayem",
            "Fahim Faysal Jeem",
            "Shehab",
            "Alam Mohammed Alvee",
            "Abdullah-Al-Amin",
            "Nayeem Ferdaus Pranto",
            "Adnan",
            "Rafid Mostafiz",
            "Abdullah",
            "Siam",
            "Kabbo",
            "Mahir Nurain",
            "Md. Mahedi Hasan Saikot",
            "Md Tahmid Khan",
            "Ahad Alvi",
            "Abdur Razzak",
            "Ashraf Uddaula Shohag",
            "Faisal",
            "Md. Mostafizur Rahman",
            "Sakib Ahmed",
            "Rafin Abedin",
            "Md Sakib Raihan Kabbo",
            "Mashrur Hossain",
            "Ratul Hasan",
            "Reduan Maruf Alif",
            "Md Mustakim Bellal",
            "Abu Huraira Azad Monmoy",
            "Aditya",
            "Fuad",
            "Hasibul Karim Ratul",
            "Al Jawad",
            "Ahmed Nur Ratul",
            "Abdullah Sheehan",
            "Sazzad",
            "F. Rabbi",
            "Rafed Al Ratul",
            "Saif Manzur",
            "Ahnaf Akif Hossain Alif",
            "Taha Rashidul Karim",
            "Tanvir",
            "Md Foysal Ahmmed",
            "Antik",
            "Md Minhajur Rahman",
            "Wasik",
            "Jarir",
            "Sizan Mehatarim",
            "Nur Mohammad Hamim",
            "Mohotadi Haque Mubin",
            "Md Shahedul Islam",
            "Abuhena Talukder",
            "Mohammad Tajrian Chowdhury",
            "Md. Sadat Tawhid",
            "Abrar",
            "Md. Mostain Ahsan",
            "Shahadat Hossen",
            "Fahim",
            "Sazid",
            "Riadul Islam",
            "Naiymul Shiyam",
            "Soukhin Azad",
            "Rafi Bin Alam",
            "Nafi",
            "Md. Mojahedul Islam Sajib",
            "Rohan",
            "Abdullah Al Fahme",
            "Sharier Ahamed",
            "Md. Arin Al Arik",
            "Md. Shajidur Rahman Emon",
            "Nafis Iqbal",
            "Mohammad Tanvirul Islam",
            "Nawrin Khan",
            "Mezanur Rahman",
            "Nafis Hasan",
            "Shohanur",
            "Anoy",
            "Saliho Ahmed Meher",
            "Md Azmain Mahtab Mahir",
            "Md. Safkat Rahman Safat",
            "Adib Razzak Nihal",
            "Muhammad Abrarul Huq",
            "Nazmus Sakib Khan",
            "Shahriar Hossain Simanto",
            "Mostafizur Rahman",
            "Md. Rakibul Hasan",
            "Samiul Islam Chowdhury",
            "Wafiqur Rahman",
            "Iftikhar Saadat",
            "Md. Mubasshirul Alam",
            "Khalid Saifullah Riad",
            "Nazmul Hasan Jony",
            "Ahmed Al Borat",
            "Rakib Khan",
            "Md. Siyam Islam Alvy",
            "Md. Etharul",
            "Shahi",
            "A Ratul Bin Helal Woasi",
            "Tahsin Bhuiyan",
            "Auntik",
            "Dibbo J.B.",
            "Arif Mahmud",
            "Nahian Kabir Tamim",
            "Razeen",
            "Shafayet",
            "Md. Ahosanul Haque Shohan",
            "Mahi Karim",
            "Rohan",
            "Mohammad Abir Khan",
            "Abrar Ibn Zaman",
            "Abdullah Anam Saif",
            "Md. Rowshan Ul Islam",
            "Miskat Rana",
            "Abrar Fahim",
            "Md Morsalin Hasan",
            "Muntasir Rafil",
            "Jahidul Islam Shaun",
            "Alve",
            "Swapnil Mandal",
            "Samiul Islam Saron",
            "Prince",
            "S. M. Arnob",
            "Tanzil Kabir",
            "Abiswker",
            "Muhallil Munawar",
            "Tanim",
            "Sajeed Ilahi Khan",
            "Md. Tanvir Faruk",
            "Salman",
            "Md Arif Shahriar",
            "Md. Arafat Biswas",
            "Shahed Iqbal"
],
        // Fallback photos in case Apps Script is not configured
        fallbackPhotos: [
            "https://drive.google.com/thumbnail?sz=w600&id=13Ik5-4sUa28UCv9-wUXWXlYBMbFNHWNK",
            "https://drive.google.com/thumbnail?sz=w600&id=11pAdM3KveawXxFGQwGq1BzSV_sNfmyLn",
            "https://drive.google.com/thumbnail?sz=w600&id=1UbLZSyH1BYCYUPIfsyqarL_nHoJJsxpR",
            "https://drive.google.com/thumbnail?sz=w600&id=1772qhFaZFBuTjiVQaU_yNHb1cUtR1FE1",
            "https://drive.google.com/thumbnail?sz=w600&id=135Ab5XMapfM9k4n64VH2p5-p0oRNO5jg",
            "https://drive.google.com/thumbnail?sz=w600&id=1RhCO1PWtGf_LLLg2pIGEntkKW5LtfW3b",
            "https://drive.google.com/thumbnail?sz=w600&id=1_vdEmSsrtTTFjYOwi-_A-MWFCd8d35Nc",
            "https://drive.google.com/thumbnail?sz=w600&id=1PX7o0oPuCLr1ry6CA7kIRpGWKBTTloja",
            "https://drive.google.com/thumbnail?sz=w600&id=1OEiNZEl0Qloa5ZFHGZX1V8CfwCd3JAaM",
            "https://drive.google.com/thumbnail?sz=w600&id=1h1KLwbm_SwWESRaTGX19bha2-BFucS7X",
            "https://drive.google.com/thumbnail?sz=w600&id=1NYcC80Z6Vh-moGF38RFWPg0Re0C7zbS7",
            "https://drive.google.com/thumbnail?sz=w600&id=1P__z5pG3WNKVx9dlck5ryfhEZfYrNiZw",
            "https://drive.google.com/thumbnail?sz=w600&id=1Tvj00hGLbFdoU2iEV_56Hx3bCGxL-bNW",
            "https://drive.google.com/thumbnail?sz=w600&id=1RFHL5CT26l3rJCSKrU0-QOtT3Qr1uSSJ",
            "https://drive.google.com/thumbnail?sz=w600&id=1l7-zMKtnPqsq_K45znGmE-ilbP2YHHc9",
            "https://drive.google.com/thumbnail?sz=w600&id=1V_L-Nm9FbbI5FcaNa-jlMeQZQ3AXMlzC",
            "https://drive.google.com/thumbnail?sz=w600&id=1JiKzdNMCz9ZJHMC7jrcNMt3T6Jv5ZHhe",
            "https://drive.google.com/thumbnail?sz=w600&id=1Gjb-bvNx-5Y6trGxCeTwF7bMnHfT4bAG",
            "https://drive.google.com/thumbnail?sz=w600&id=1BeQmHy6b2jChNyjEDYE2Wy9XayQN8QbH",
            "https://drive.google.com/thumbnail?sz=w600&id=18SLtGQHW1z42kfmWfIppqZ95_wbtZlUd",
            "https://drive.google.com/thumbnail?sz=w600&id=1GdTp1GGskKgBtscqjbqegwLDUveaM2Ik",
            "https://drive.google.com/thumbnail?sz=w600&id=1KjlVAJEw997JBgtUPovzm2y1BIZwOnDu",
            "https://drive.google.com/thumbnail?sz=w600&id=1b951Z_SfcU3jOr8m1W1QAOxi1alH02nk",
            "https://drive.google.com/thumbnail?sz=w600&id=1J0uXXfZZy7Zi7H8qQcaUIB6kAeXBTOzA",
            "https://drive.google.com/thumbnail?sz=w600&id=195lcNL_tHEzsK1J1ei9MPf1z9qJMnusO",
            "https://drive.google.com/thumbnail?sz=w600&id=1ekl35jC-bTUaoXTmZQHPZeyCvDrRvI7P",
            "https://drive.google.com/thumbnail?sz=w600&id=1SUqQsu2umt4JrIc5tK81wP78CPFhG3Ny",
            "https://drive.google.com/thumbnail?sz=w600&id=16RURuh1xnh2nxu86oVw-bwqydS7hgbCT",
            "https://drive.google.com/thumbnail?sz=w600&id=11iJ4dbnXhXfI6errE7sw9hLjS8p9O8LK",
            "https://drive.google.com/thumbnail?sz=w600&id=1HWCWY6swGR58_O71lnj0blmSHrf4MKh3",
            "https://drive.google.com/thumbnail?sz=w600&id=1a2RLXX-a0taVi6pt4IyaUvSacIibk7cR",
            "https://drive.google.com/thumbnail?sz=w600&id=1VBrxfnsI_5jIDcZro-NsUKB0uf-SjGZT",
            "https://drive.google.com/thumbnail?sz=w600&id=1GQgsFqpO429T2Epz8UPngnk4mhUpAyZF",
            "https://drive.google.com/thumbnail?sz=w600&id=1ZX3FVNOdkHQSj5zXh2g1xEjYlB7QVFlc",
            "https://drive.google.com/thumbnail?sz=w600&id=14KJgFdkNX7KMUDPmIU1iCMK_6_Yb-FKm",
            "https://drive.google.com/thumbnail?sz=w600&id=1FAlHQwss-Tmp4ykebEKagYaU5LioO-Wo",
            "https://drive.google.com/thumbnail?sz=w600&id=1TjA0zmP-FMwhM4FX1RE0mE8KxboYZjig",
            "https://drive.google.com/thumbnail?sz=w600&id=1-BUZ2EAp6ydCm3jqAlRjX78LhWdZwFtH",
            "https://drive.google.com/thumbnail?sz=w600&id=19a0kr6E9JktsxRKGx1eH7jv6ryVx46M3",
            "https://drive.google.com/thumbnail?sz=w600&id=1ItVK07n0cPPFRLkWtBdTnwnKQGtgbg1O",
            "https://drive.google.com/thumbnail?sz=w600&id=1MVdchLiYpRP4dsgwpjF1N7fpKU5VCK7_",
            "https://drive.google.com/thumbnail?sz=w600&id=1r8wsD5XEdksjnHbKMFq8IckODGHE3RPw",
            "https://drive.google.com/thumbnail?sz=w600&id=1VpVKVonfR5rE-HfrXOZt-QCwnrMF8ACP",
            "https://drive.google.com/thumbnail?sz=w600&id=16HbtVIrWSjESA0vw1IgHikOXVDujZqR_",
            "https://drive.google.com/thumbnail?sz=w600&id=16TzAnS91SXlomSkFvhkv0DtQm2vzRujB",
            "https://drive.google.com/thumbnail?sz=w600&id=1JVQI98NftzBqjLm-Zsv6x2cVa_sza3L8",
            "https://drive.google.com/thumbnail?sz=w600&id=11zhHRJXWQ_Oy78pm93mzaclkov1wiOUg",
            "https://drive.google.com/thumbnail?sz=w600&id=1SphNk2WwZT8Su0A3W0zr0sa1D2b2VoQ1",
            "https://drive.google.com/thumbnail?sz=w600&id=1suOdBDxINF6aMVemg5eE-JYwrRNW9ec6"
]
    }
};

/* ── Utility: Animated counter ────────────────────────────────── */
function animateCount(el, target, isMoney = false, prefix = '') {
    if (!el) return;
    const steps = 40, dur = 1000, iv = dur / steps;
    let step = 0;
    el.classList.add('animate');
    clearInterval(el._t);
    el._t = setInterval(() => {
        step++;
        const v = target * (1 - Math.pow(1 - step / steps, 3));
        el.textContent = isMoney
            ? prefix + Math.round(v).toLocaleString('en-BD')
            : prefix + Math.round(v).toLocaleString('en-BD');
        if (step >= steps) {
            clearInterval(el._t);
            el.textContent = isMoney
                ? prefix + target.toLocaleString('en-BD')
                : prefix + target.toLocaleString('en-BD');
        }
    }, iv);
}

/* ── Main Data Binding ────────────────────────────────────────── */
async function loadYearData(yearStr) {
    const data = YEARLY_DATA[yearStr];
    if (!data) return;

    // 1. Dual Stats
    animateCount(document.getElementById('statTotal'), data.totalHeadcount);
    animateCount(document.getElementById('statAmount'), data.totalAmount, true, '৳ ');

    // 2. Render Special Contributors (NO amount filter, NO amount display)
    let showAllDonations = false;
    function renderDonations() {
        const tbodyDonations = document.getElementById('donationTableBody');
        if (!data.donations || data.donations.length === 0) {
            tbodyDonations.innerHTML = `<tr><td class="loading-cell">No contributors listed for this year.</td></tr>`;
            return;
        }
        const limit = 10;
        const toShow = showAllDonations ? data.donations : data.donations.slice(0, limit);
        let html = toShow.map(d => `
            <tr>
                <td style="font-weight: 500">${d.name}</td>
            </tr>
        `).join('');
        
        if (!showAllDonations && data.donations.length > limit) {
            html += `<tr id="showMoreDonationsRow"><td style="text-align:center; padding: 1rem; color:var(--blue-light); cursor:pointer; font-weight:600; background:rgba(59,130,246,0.05);">↓ Read ${data.donations.length - limit} more contributors...</td></tr>`;
        } else if (showAllDonations && data.donations.length > limit) {
            html += `<tr id="showLessDonationsRow"><td style="text-align:center; padding: 1rem; color:var(--muted); cursor:pointer; font-weight:600; background:rgba(255,255,255,0.02);">↑ Show less</td></tr>`;
        }
        tbodyDonations.innerHTML = html;
        
        const moreBtn = document.getElementById('showMoreDonationsRow');
        if(moreBtn) moreBtn.onclick = () => { showAllDonations = true; renderDonations(); };
        const lessBtn = document.getElementById('showLessDonationsRow');
        if(lessBtn) lessBtn.onclick = () => { showAllDonations = false; renderDonations(); };
    }
    renderDonations();

    // 3. Render Volunteers
    let showAllVolunteers = false;
    function renderVolunteers() {
        const volGrid = document.getElementById('volunteerGrid');
        if (data.volunteers && data.volunteers.length) {
            const limit = 20;
            const toShow = showAllVolunteers ? data.volunteers : data.volunteers.slice(0, limit);
            let html = toShow.map(v => `<div class="volunteer-badge">${v}</div>`).join('');
            
            if (!showAllVolunteers && data.volunteers.length > limit) {
                 html += `<div class="volunteer-badge" style="background:rgba(59,130,246,0.15); color:var(--blue-light); border-color: rgba(59,130,246,0.3); border-style: dashed; cursor:pointer;" id="showMoreVolunteers">+ ${data.volunteers.length - limit} More</div>`;
            } else if (showAllVolunteers && data.volunteers.length > limit) {
                 html += `<div class="volunteer-badge" style="background:rgba(255,255,255,0.05); color:var(--muted); border-color: rgba(255,255,255,0.1); border-style: dashed; cursor:pointer;" id="showLessVolunteers">- Show less</div>`;
            }
            volGrid.innerHTML = html;

            const moreBtn = document.getElementById('showMoreVolunteers');
            if(moreBtn) moreBtn.onclick = () => { showAllVolunteers = true; renderVolunteers(); };
            const lessBtn = document.getElementById('showLessVolunteers');
            if(lessBtn) lessBtn.onclick = () => { showAllVolunteers = false; renderVolunteers(); };
        } else {
            volGrid.innerHTML = `<div class="loading-cell" style="width: 100%">No volunteers listed for this year.</div>`;
        }
    }
    renderVolunteers();

    // 4. Render Photo Gallery (Dynamic Fetch overrides Fallback)
    const galleryGrid = document.getElementById('galleryGrid');
    const galleryLoader = document.getElementById('galleryLoader');
    
    if (APPS_SCRIPT_URL) {
        galleryLoader.style.display = 'flex';
        try {
            const response = await fetch(`${APPS_SCRIPT_URL}?year=${yearStr}`);
            const result = await response.json();
            if (result.success && result.images.length > 0) {
                renderGallery(galleryGrid, result.images);
            } else {
                throw new Error("No images found or fetch failed.");
            }
        } catch (error) {
            console.warn("Failed to fetch live images, falling back to static config.", error);
            renderGallery(galleryGrid, data.fallbackPhotos || []);
        } finally {
            galleryLoader.style.display = 'none';
        }
    } else {
        // Use fallback if no URL configured
        renderGallery(galleryGrid, data.fallbackPhotos || []);
    }

    document.getElementById('tickerContent').textContent = 
        `✨ Showing Event Memories for ${yearStr} • Special Thanks to ${data.arrangedBy} ✨`;
}

function renderGallery(container, imageUrls) {
    if (!imageUrls || imageUrls.length === 0) {
        container.innerHTML = `<div class="loading-cell" style="grid-column: 1 / -1">No photos currently uploaded. Adding photos to the mapped Drive folder will spawn them here automatically!</div>`;
        return;
    }
    
    // Create skeleton frames with loading states
    container.innerHTML = imageUrls.map((url, index) => {
        const fileIdMatch = url.match(/id=([a-zA-Z0-9_-]+)/);
        const fileId = fileIdMatch ? fileIdMatch[1] : '';
        const previewUrl = `https://drive.google.com/file/d/${fileId}/preview`;
        
        return `
        <div class="gallery-item loading-state" id="gallery-container-${index}" style="position:relative;">
            <div class="img-loader"></div>
            <img style="opacity: 0; transition: opacity 0.5s; cursor: pointer; width: 100%; height: 100%; object-fit: cover;" 
                 alt="Event Memory" 
                 data-src="${url}"
                 data-preview="${previewUrl}"
                 onclick="openLightbox('${previewUrl}')"
                 id="gallery-img-${index}"
            />
        </div>
        `;
    }).join('');

    loadImagesSequentially(imageUrls.length);
}

// Loads a maximum of 4 images at a time to prevent Google Drive rate-limit (403/429 errors)
function loadImagesSequentially(totalImages) {
    let currentIdx = 0;
    let activeLoads = 0;
    const CONCURRENCY_LIMIT = 4;

    function loadNext() {
        if (currentIdx >= totalImages) return;
        if (activeLoads >= CONCURRENCY_LIMIT) return;

        const idx = currentIdx++;
        activeLoads++;

        const img = document.getElementById(`gallery-img-${idx}`);
        const container = document.getElementById(`gallery-container-${idx}`);

        if(!img) {
            activeLoads--;
            loadNext();
            return;
        }

        img.onload = () => {
            img.style.opacity = '1';
            const loader = container.querySelector('.img-loader');
            if(loader) loader.style.display = 'none';
            container.classList.remove('loading-state');
            activeLoads--;
            loadNext();
        };

        let retries = 0;
        img.onerror = () => {
            if (retries === 0) {
                retries++;
                setTimeout(() => {
                    img.src = img.getAttribute('data-src') + '&r=1';
                }, 2000); // 1 retry attempt for rate limiting
            } else {
                // Completely failed. Release the queue lock!
                const loader = container.querySelector('.img-loader');
                if(loader) loader.style.display = 'none';
                
                // Show a clickable fallback text instead of endless spinner
                img.style.display = 'none';
                if(!container.querySelector('.fallback-text')) {
                    container.innerHTML += '<span class="fallback-text" style="font-size:0.85rem; color:var(--blue-light); padding:1rem; text-align:center; cursor:pointer;">Preview<br>Click to view</span>';
                    container.onclick = () => openLightbox(img.getAttribute('data-preview'));
                }
                
                container.classList.remove('loading-state');
                activeLoads--;
                loadNext();
            }
        };

        // Trigger load
        img.src = img.getAttribute('data-src');
        
        loadNext();
    }

    for(let i=0; i<CONCURRENCY_LIMIT; i++) {
        loadNext();
    }
}

// Lightbox logic
function openLightbox(iframeLink) {
    const lb = document.getElementById('lightbox');
    const lbIframe = document.getElementById('lightboxIframe');
    if(lb && lbIframe) {
        lbIframe.src = iframeLink;
        lb.style.display = 'flex';
    }
}

/* ── Initialization ────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
    // Lightbox handlers
    const lbClose = document.getElementById('lightboxClose');
    const lb = document.getElementById('lightbox');
    if(lbClose && lb) {
        lbClose.onclick = () => lb.style.display = 'none';
        lb.onclick = (e) => {
            if(e.target === lb) lb.style.display = 'none';
        }
    }
    
    // Year Selector
    const yearSelect = document.getElementById('yearSelector');
    if (yearSelect) {
        yearSelect.addEventListener('change', (e) => {
            loadYearData(e.target.value);
        });
    }
    // Load default year
    loadYearData("2026");
});
