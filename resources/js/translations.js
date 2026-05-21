const translations = {
    "en": {
        // UI Core
        "nav_pre": "Pre",
        "nav_auton": "Auton",
        "nav_teleop": "Teleop",
        "nav_endgame": "Endgame",
        "nav_post": "Post",
        "nav_qr": "QR",
        "nav_history": "History",
        
        "page_prematch": "pre-match",
        "page_auton": "Auton",
        "page_teleop": "Teleop",
        "page_endgame": "Endgame",
        "page_postmatch": "Miscellaneous",
        "page_qrcode": "Generate QR Code",
        "page_history": "Saved Matches",
        
        "btn_next": "Next",
        "btn_prev": "Prev",
        "btn_start": "Start",
        "btn_reset": "Reset",
        "btn_new_cycle": "New Cycle",
        "btn_undo": "Undo",
        "btn_flip": "Flip Image",
        "btn_display_data": "Display Data",
        "btn_copy_data": "Copy Data",
        "btn_send_sheets": "Send to Google Sheets",
        "btn_clear": "Clear Form",
        
        "msg_missing": "Missing required field: ",
        "msg_no_history": "No saved matches yet.",
        "msg_view_qr": "View QR",
        "msg_reload_warning": "Language changed. Reload page to apply to all fields? Current match data will be lost.",

        // FRC General Config Strings
        "Scouter Initials": "Scouter Initials",
        "Event": "Event",
        "Match Level": "Match Level",
        "Match #": "Match #",
        "Robot": "Robot",
        "Team #": "Team #",
        "Comments": "Comments",
        "Driver Skill": "Driver Skill",
        "Defense Rating": "Defense Rating",
        "Speed Rating": "Speed Rating",
        "Make good<br>alliance partner?": "Make good<br>alliance partner?",
        
        // 2026 Specific
        "Auto Start Location": "Auto Start Location",
        "Auto Shooting Location": "Auto Shooting Location",
        "Shooting Locations": "Shooting Locations",
        "Fuel Scored": "Fuel Scored",
        "Pass from Neutral Zone": "Pass from Neutral Zone",
        "Pass from Opp Alliance Zone": "Pass from Opp Alliance Zone",
        "Climb (L1)": "Climb (L1)",
        "Climb": "Climb",
        "Pickup from Depot": "Pickup from Depot",
        "Pickup from Outpost": "Pickup from Outpost",
        "Pickup from Neutral Zone": "Pickup from Neutral Zone",
        "Pickup from Floor": "Pickup from Floor",
        "Crossed Bump": "Crossed Bump",
        "Crossed Trench": "Crossed Trench",
        "Died/Immobilized": "Died/Immobilized",
        "Tippy<br>(almost tipped over)": "Tippy<br>(almost tipped over)",
        "Was Defended": "Was Defended",
        "Excessive Penalties": "Excessive Penalties",
        "Fuel Percentage": "Fuel Percentage"
    },
    "tr": {
        // UI Core
        "nav_pre": "Maç Öncesi",
        "nav_auton": "Otonom",
        "nav_teleop": "Teleop",
        "nav_endgame": "Oyun Sonu",
        "nav_post": "Çeşitli",
        "nav_qr": "QR",
        "nav_history": "Geçmiş",
        
        "page_prematch": "maç öncesi",
        "page_auton": "Otonom",
        "page_teleop": "Teleop",
        "page_endgame": "Oyun Sonu",
        "page_postmatch": "Çeşitli",
        "page_qrcode": "QR Kod Oluştur",
        "page_history": "Kaydedilen Maçlar",
        
        "btn_next": "İleri",
        "btn_prev": "Geri",
        "btn_start": "Başla",
        "btn_reset": "Sıfırla",
        "btn_new_cycle": "Yeni Döngü",
        "btn_undo": "Geri Al",
        "btn_flip": "Görseli Çevir",
        "btn_display_data": "Veriyi Göster",
        "btn_copy_data": "Veriyi Kopyala",
        "btn_send_sheets": "Google Sheets'e Gönder",
        "btn_clear": "Formu Temizle",
        
        "msg_missing": "Zorunlu alan eksik: ",
        "msg_no_history": "Henüz kaydedilmiş maç yok.",
        "msg_view_qr": "QR'ı Gör",
        "msg_reload_warning": "Dil değiştirildi. Tüm alanlara uygulanması için sayfa yenilensin mi? Mevcut maç verisi kaybolacaktır.",

        // FRC General Config Strings
        "Scouter Initials": "Gözlemci Baş Harfleri",
        "Event": "Etkinlik",
        "Match Level": "Maç Seviyesi",
        "Match #": "Maç No",
        "Robot": "Robot",
        "Team #": "Takım No",
        "Comments": "Yorumlar",
        "Driver Skill": "Sürücü Yeteneği",
        "Defense Rating": "Savunma Puanı",
        "Speed Rating": "Hız Puanı",
        "Make good<br>alliance partner?": "İyi Bir<br>Müttefik Olur Mu?",
        
        // 2026 Specific
        "Auto Start Location": "Otonom Başlangıç Konumu",
        "Auto Shooting Location": "Otonom Atış Konumu",
        "Shooting Locations": "Atış Konumları",
        "Fuel Scored": "Kazanılan Yakıt",
        "Pass from Neutral Zone": "Nötr Bölgeden Pas",
        "Pass from Opp Alliance Zone": "Rakip İttifak Bölgesinden Pas",
        "Climb (L1)": "Tırmanma (L1)",
        "Climb": "Tırmanma",
        "Pickup from Depot": "Depodan Alım",
        "Pickup from Outpost": "Karakoldan Alım",
        "Pickup from Neutral Zone": "Nötr Bölgeden Alım",
        "Pickup from Floor": "Yerden Alım",
        "Crossed Bump": "Kasis Geçişi",
        "Crossed Trench": "Hendek Geçişi",
        "Died/Immobilized": "Bozuldu/Hareketsiz",
        "Tippy<br>(almost tipped over)": "Devrilmeye<br>Müsait",
        "Was Defended": "Savunuldu",
        "Excessive Penalties": "Aşırı Ceza",
        "Fuel Percentage": "Yakıt Yüzdesi"
    }
};

let currentLanguage = localStorage.getItem('scoutLanguage') || 'en';

function setLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('scoutLanguage', lang);
    updateTranslations();
    
    if (confirm(t('msg_reload_warning'))) {
        window.location.reload();
    }
}

function updateTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLanguage] && translations[currentLanguage][key]) {
            if (el.tagName === 'INPUT' && (el.type === 'button' || el.type === 'submit')) {
                el.value = translations[currentLanguage][key];
            } else {
                el.innerHTML = translations[currentLanguage][key];
            }
        }
    });
}

function t(key) {
    if (translations[currentLanguage] && translations[currentLanguage][key]) {
        return translations[currentLanguage][key];
    }
    return key;
}

window.addEventListener('DOMContentLoaded', () => {
    // Ensure dropdown reflects current language
    let langSelect = document.getElementById('lang-select');
    if (langSelect) {
        langSelect.value = currentLanguage;
    }
    updateTranslations();
});
