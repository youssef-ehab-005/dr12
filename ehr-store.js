(function (window) {
  "use strict";

  var STORAGE_KEY = "UNIFIED_EHR_STORE_V1";
  var listeners = [];

  var DEFAULT_DB = {
    adminEntities: {
      doctors: [
        {
          id: "DOC-101",
          name: "د. خالد منصور",
          specialty: "استشاري القلب والأوعية الدموية",
          facility: "عيادة القلب التخصصية",
          phone: "01055511101",
          license: "LIC-DOC-881",
          active: true
        },
        {
          id: "DOC-102",
          name: "د. هالة حسن",
          specialty: "استشاري الباطنة العامة",
          facility: "مستشفى الحياة التخصصي",
          phone: "01055511102",
          license: "LIC-DOC-882",
          active: true
        }
      ],
      labs: [
        {
          id: "LAB-201",
          name: "معمل الدقة للتحاليل الطبية",
          branch: "الفرع الرئيسي",
          phone: "01055522201",
          license: "LIC-LAB-401",
          active: true
        },
        {
          id: "LAB-202",
          name: "مختبر الحياة المرجعي",
          branch: "فرع المنصورة",
          phone: "01055522202",
          license: "LIC-LAB-402",
          active: true
        }
      ],
      radiology: [
        {
          id: "RAD-301",
          name: "مركز النور للأشعة والتحاليل",
          modalities: "X-Ray, Ultrasound, CT, MRI",
          phone: "01055533301",
          license: "LIC-RAD-501",
          active: true
        },
        {
          id: "RAD-302",
          name: "مركز الأمل للأشعة التشخيصية",
          modalities: "Echo, CT, MRI",
          phone: "01055533302",
          license: "LIC-RAD-502",
          active: true
        }
      ],
      hospitals: [
        {
          id: "HOS-401",
          name: "مستشفى الحياة التخصصي",
          departments: "القلب، الباطنة، الطوارئ، العناية المركزة",
          phone: "01055544401",
          license: "LIC-HOS-901",
          active: true
        },
        {
          id: "HOS-402",
          name: "مستشفى النيل الدولي",
          departments: "الباطنة، الجراحة، الطوارئ",
          phone: "01055544402",
          license: "LIC-HOS-902",
          active: true
        }
      ]
    },
    patients: {
      "01001234567": {
        name: "أحمد علي",
        age: 34,
        phone: "01001234567",
        email: "ahmed.ali@example.com",
        authProviders: ["phone"],
        medicalId: "MED-2026-1001",
        bloodType: "O+",
        allergies: "لا يوجد",
        chronic: "ارتفاع طفيف في ضغط الدم",
        appointments: [
          { id: "APT-102", facility: "عيادة القلب — د. خالد", date: "2026-12-02 11:30", reason: "متابعة ضغط الدم", status: "مؤكد" },
          { id: "APT-101", facility: "عيادة القلب — د. خالد", date: "2026-11-25 10:00", reason: "فحص دوري", status: "مكتمل" }
        ],
        prescriptions: [
          {
            id: "RX-9001",
            doctor: "د. خالد منصور (استشاري القلب)",
            clinic: "عيادة القلب التخصصية",
            date: "2026-11-28",
            diagnosis: "ارتفاع طفيف في ضغط الدم",
            status: "بانتظار الصرف",
            meds: [
              { name: "كونكور 5 مجم (Bisoprolol)", dose: "قرص واحد صباحاً بعد الإفطار", dispensed: false },
              { name: "ليبيتور 20 مجم (Atorvastatin)", dose: "قرص واحد مساءً", dispensed: false }
            ]
          },
          {
            id: "RX-8840",
            doctor: "د. هالة (استشاري الباطنة)",
            clinic: "مستشفى الحياة",
            date: "2026-09-14",
            diagnosis: "نقص فيتامين د",
            status: "تم الصرف",
            meds: [
              { name: "فيدروب / فيتامين د3 5000", dose: "كبسولة يومياً لمدة شهرين", dispensed: true }
            ]
          }
        ],
        results: [
          {
            id: "RES-301",
            testName: "صورة دم كاملة (CBC)",
            lab: "معمل الدقة للتحاليل الطبية",
            specialist: "د. مروة السعيد",
            date: "2026-11-25",
            flag: "طبيعية",
            summary: "الهيموجلوبين 14.8 g/dL — كرات الدم البيضاء 6.9 — الصفائح 260 (النتائج طبيعية)"
          },
          {
            id: "RES-290",
            testName: "تحليل دهون كاملة (Lipid Panel)",
            lab: "معمل الدقة للتحاليل الطبية",
            specialist: "د. مروة السعيد",
            date: "2026-11-25",
            flag: "طبيعية",
            summary: "الكوليسترول الكلي 182 mg/dL — الدهون الثلاثية 135 mg/dL"
          }
        ],
        pendingLabRequests: [
          {
            id: "REQ-501",
            testName: "وظائف الكلى والكرياتينين",
            requestedBy: "د. خالد منصور — عيادة القلب التخصصية",
            date: "2026-11-28",
            status: "قيد سحب العينة",
            notes: "مطلوب قبل تعديل جرعة دواء الضغط"
          }
        ],
        pendingScans: [
          {
            id: "RAD-701",
            modality: "موجات صوتية على القلب (Echocardiography)",
            requestedBy: "د. خالد منصور — عيادة القلب التخصصية",
            date: "2026-11-28",
            status: "بانتظار التقرير",
            notes: "تقييم كفاءة عضلة القلب مع متابعة ضغط الدم"
          }
        ],
        completedReports: [
          {
            id: "IMG-410",
            modality: "أشعة سينية على الصدر (Chest X-Ray)",
            center: "مركز النور للأشعة والتحاليل",
            radiologist: "د. سامح عبد العزيز",
            dicomId: "DCM-2026-4102",
            date: "2026-11-20",
            flag: "طبيعي",
            report: "حجم القلب طبيعي، الرئتان صافيتان تماماً ولا توجد أي ارتشاحات أو تجمعات."
          }
        ],
        activeAdmissions: [
          {
            id: "ADM-201",
            hospital: "مستشفى الحياة التخصصي",
            dept: "قسم القلب والأوعية الدموية",
            room: "غرفة 210 — سرير A",
            doctor: "د. خالد منصور",
            admitDate: "2026-11-28",
            status: "مستقر — تحت الملاحظة",
            reason: "متابعة ضغط الدم وإجراء موجات صوتية على القلب"
          }
        ],
        internalOrders: [
          {
            id: "ORD-812",
            target: "معمل التحاليل الطبي",
            priority: "عاجل",
            details: "وظائف الكلى والكرياتينين + أملاح الدم",
            date: "2026-11-28 11:30",
            status: "تم الإرسال للمعمل"
          },
          {
            id: "ORD-815",
            target: "قسم الأشعة والتصوير",
            priority: "عادي",
            details: "موجات صوتية على القلب (Echocardiography)",
            date: "2026-11-28 12:00",
            status: "بانتظار التقرير"
          }
        ],
        dischargeRecords: [
          {
            id: "DIS-104",
            hospital: "مستشفى الحياة التخصصي",
            dept: "قسم الباطنة العامة",
            admitDate: "2026-09-12",
            dischargeDate: "2026-09-14",
            doctor: "د. هالة",
            summary: "تم علاج الإجهاد ونقص فيتامين د واستقرار العلامات الحيوية بالكامل."
          }
        ],
        archive: [
          { date: "2026-11-25", type: "نتيجة تحليل", title: "رفع نتيجة CBC و Lipid Panel من معمل الدقة", note: "النتائج طبيعية ومرفقة في الملف." },
          { date: "2026-11-25", type: "روشتة", title: "روشتة علاجية من د. خالد (RX-9001)", note: "تشخيص: ارتفاع طفيف في ضغط الدم." },
          { date: "2026-09-14", type: "زيارة طبية", title: "كشف باطنة في مستشفى الحياة", note: "متابعة دورية." }
        ]
      },
      "01122334455": {
        name: "سارة محمود",
        age: 28,
        phone: "01122334455",
        email: "sara.mahmoud@example.com",
        authProviders: ["phone"],
        medicalId: "MED-2026-1002",
        bloodType: "A+",
        allergies: "حساسية البنسلين",
        chronic: "لا يوجد",
        appointments: [
          { id: "APT-201", facility: "عيادة الباطنة — د. هالة", date: "2026-12-01 12:00", reason: "متابعة عامة", status: "مؤكد" }
        ],
        prescriptions: [
          {
            id: "RX-9015",
            doctor: "د. هالة (استشاري الباطنة)",
            clinic: "عيادة الباطنة",
            date: "2026-11-28",
            diagnosis: "نقص فيتامين د وإرهاق عام",
            status: "بانتظار الصرف",
            meds: [
              { name: "فيدروب / فيتامين د3 5000", dose: "كبسولة يومياً بعد الغداء", dispensed: false }
            ]
          }
        ],
        results: [],
        pendingLabRequests: [
          {
            id: "REQ-508",
            testName: "تحليل فيتامين د (Vitamin D)",
            requestedBy: "د. هالة — عيادة الباطنة",
            date: "2026-11-28",
            status: "بانتظار النتيجة",
            notes: "متابعة بعد كورس العلاج"
          }
        ],
        pendingScans: [
          {
            id: "RAD-709",
            modality: "موجات صوتية على البطن والحوض (Ultrasound)",
            requestedBy: "د. هالة — عيادة الباطنة",
            date: "2026-11-28",
            status: "جاري التصوير",
            notes: "فحص روتيني ضمن المتابعة العامة"
          }
        ],
        completedReports: [],
        activeAdmissions: [],
        internalOrders: [
          {
            id: "ORD-820",
            target: "صيدلية المستشفى الداخلية",
            priority: "عادي",
            details: "فيدروب / فيتامين د3 5000 (مع مراعاة حساسية البنسلين)",
            date: "2026-11-28 14:10",
            status: "تم الصرف"
          }
        ],
        dischargeRecords: [],
        archive: [
          { date: "2026-11-20", type: "فتح ملف", title: "إنشاء السجل الطبي الموحد", note: "تنبيه: حساسية البنسلين." }
        ]
      }
    },
    branchInventories: {
      "صيدلية الشفاء المركزية": {
        "كونكور 5 مجم (Bisoprolol)": { qty: 42, category: "أدوية وصفية", price: 68 },
        "ليبيتور 20 مجم (Atorvastatin)": { qty: 30, category: "أدوية وصفية", price: 145 },
        "فيدروب / فيتامين د3 5000": { qty: 65, category: "فيتامينات ومكملات", price: 55 },
        "أموكسيسيلين 500 مجم (Amoxicillin)": { qty: 50, category: "مضاد حيوي", price: 48 }
      },
      "صيدلية النيل": {
        "كونكور 5 مجم (Bisoprolol)": { qty: 5, category: "أدوية وصفية", price: 68 },
        "ليبيتور 20 مجم (Atorvastatin)": { qty: 18, category: "أدوية وصفية", price: 145 },
        "فيدروب / فيتامين د3 5000": { qty: 0, category: "فيتامينات ومكملات", price: 55 },
        "أموكسيسيلين 500 مجم (Amoxicillin)": { qty: 12, category: "مضاد حيوي", price: 48 }
      },
      "صيدلية السلام": {
        "كونكور 5 مجم (Bisoprolol)": { qty: 0, category: "أدوية وصفية", price: 68 },
        "ليبيتور 20 مجم (Atorvastatin)": { qty: 3, category: "أدوية وصفية", price: 145 },
        "فيدروب / فيتامين د3 5000": { qty: 24, category: "فيتامينات ومكملات", price: 55 },
        "أموكسيسيلين 500 مجم (Amoxicillin)": { qty: 0, category: "مضاد حيوي", price: 48 }
      }
    },
    dispenseHistory: [
      {
        time: "2026-11-28 14:15",
        rxId: "RX-8840",
        patient: "أحمد علي (01001234567)",
        branch: "صيدلية الشفاء المركزية",
        pharmacist: "د. طارق عبد الله",
        note: "صرف كامل — فيدروب / فيتامين د3 5000"
      }
    ]
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function ensureAdminEntitiesShape(entities) {
    var base = clone(DEFAULT_DB.adminEntities);
    var src = entities || {};
    return {
      doctors: Array.isArray(src.doctors) ? src.doctors : base.doctors,
      labs: Array.isArray(src.labs) ? src.labs : base.labs,
      radiology: Array.isArray(src.radiology) ? src.radiology : base.radiology,
      hospitals: Array.isArray(src.hospitals) ? src.hospitals : base.hospitals
    };
  }

  function ensurePatientShape(p, phone) {
    var base = {
      name: "مريض (" + phone + ")",
      age: 30,
      phone: phone,
      email: "",
      authProviders: ["phone"],
      medicalId: "MED-2026-" + Math.floor(1000 + Math.random() * 9000),
      bloodType: "غير محدد",
      allergies: "لا يوجد",
      chronic: "لا يوجد",
      appointments: [],
      prescriptions: [],
      results: [],
      pendingLabRequests: [],
      pendingScans: [],
      completedReports: [],
      activeAdmissions: [],
      internalOrders: [],
      dischargeRecords: [],
      archive: []
    };
    var merged = Object.assign(base, p || {});
    merged.phone = merged.phone || phone;
    merged.authProviders = Array.isArray(merged.authProviders) ? merged.authProviders : ["phone"];
    merged.appointments = merged.appointments || [];
    merged.prescriptions = merged.prescriptions || [];
    merged.results = merged.results || [];
    merged.pendingLabRequests = merged.pendingLabRequests || [];
    merged.pendingScans = merged.pendingScans || [];
    merged.completedReports = merged.completedReports || [];
    merged.activeAdmissions = merged.activeAdmissions || [];
    merged.internalOrders = merged.internalOrders || [];
    merged.dischargeRecords = merged.dischargeRecords || [];
    merged.archive = merged.archive || [];
    return merged;
  }

  function loadDB() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        var fresh = clone(DEFAULT_DB);
        saveDB(fresh, false);
        return fresh;
      }
      var parsed = JSON.parse(raw);
      parsed.adminEntities = ensureAdminEntitiesShape(parsed.adminEntities);
      parsed.patients = parsed.patients || {};
      Object.keys(parsed.patients).forEach(function (phone) {
        parsed.patients[phone] = ensurePatientShape(parsed.patients[phone], phone);
      });
      parsed.branchInventories = parsed.branchInventories || clone(DEFAULT_DB.branchInventories);
      parsed.dispenseHistory = parsed.dispenseHistory || [];
      return parsed;
    } catch (e) {
      return clone(DEFAULT_DB);
    }
  }

  function saveDB(db, notify) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    } catch (e) {}
    if (notify !== false) {
      listeners.forEach(function (fn) {
        try { fn(db); } catch (e) {}
      });
    }
  }

  function resetDB() {
    var fresh = clone(DEFAULT_DB);
    saveDB(fresh, true);
    return fresh;
  }

  function getOrCreatePatient(db, phoneOrKey, meta) {
    var clean = (phoneOrKey || "").replace(/\s+/g, "").trim();
    if (!clean) return null;

    var info = meta || {};
    var matchedKey = null;

    if (db.patients[clean]) {
      matchedKey = clean;
    } else if (info.email) {
      var targetEmail = info.email.toLowerCase();
      var keys = Object.keys(db.patients);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        if ((db.patients[k].email || "").toLowerCase() === targetEmail) {
          matchedKey = k;
          break;
        }
      }
    }

    var recordKey = matchedKey || clean;
    var provider = info.provider || "phone";

    if (!db.patients[recordKey]) {
      db.patients[recordKey] = ensurePatientShape({
        name: info.name || ("مريض (" + recordKey + ")"),
        phone: /^\d{7,}$/.test(recordKey) ? recordKey : (info.phone || ""),
        email: info.email || (recordKey.indexOf("@") !== -1 ? recordKey : ""),
        authProviders: [provider],
        archive: [{
          date: "2026-11-28",
          type: "فتح ملف",
          title: "إنشاء السجل الطبي الموحد",
          note: "تم تسجيل الحساب عبر (" + provider + ") بالمعرف " + recordKey
        }]
      }, recordKey);
    } else {
      var existing = ensurePatientShape(db.patients[recordKey], recordKey);
      if (info.name && existing.name.indexOf("مريض (") === 0) {
        existing.name = info.name;
      }
      if (info.email && !existing.email) {
        existing.email = info.email;
      }
      if (existing.authProviders.indexOf(provider) === -1) {
        existing.authProviders.push(provider);
      }
      db.patients[recordKey] = existing;
    }

    return { key: recordKey, patient: db.patients[recordKey] };
  }

  function addAdminEntity(type, item) {
    var validTypes = ["doctors", "labs", "radiology", "hospitals"];
    if (validTypes.indexOf(type) === -1) return null;
    var db = loadDB();
    db.adminEntities = ensureAdminEntitiesShape(db.adminEntities);
    var prefixMap = { doctors: "DOC", labs: "LAB", radiology: "RAD", hospitals: "HOS" };
    var newItem = Object.assign({
      id: prefixMap[type] + "-" + Math.floor(100 + Math.random() * 900),
      active: true
    }, item || {});
    db.adminEntities[type].unshift(newItem);
    saveDB(db, true);
    return newItem;
  }

  function toggleAdminEntity(type, id) {
    var db = loadDB();
    var list = (db.adminEntities && db.adminEntities[type]) || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) {
        list[i].active = !list[i].active;
        saveDB(db, true);
        return list[i];
      }
    }
    return null;
  }

  function deleteAdminEntity(type, id) {
    var db = loadDB();
    var list = (db.adminEntities && db.adminEntities[type]) || [];
    var next = list.filter(function (item) { return item.id !== id; });
    db.adminEntities[type] = next;
    saveDB(db, true);
  }

  function subscribe(fn) {
    listeners.push(fn);
  }

  window.addEventListener("storage", function (ev) {
    if (ev.key === STORAGE_KEY) {
      var db = loadDB();
      listeners.forEach(function (fn) {
        try { fn(db); } catch (e) {}
      });
    }
  });

  window.EHRStore = {
    load: loadDB,
    save: saveDB,
    reset: resetDB,
    getOrCreatePatient: function (db, phoneOrKey, meta) {
      var res = getOrCreatePatient(db, phoneOrKey, meta);
      return res ? res.patient : null;
    },
    resolvePatientAccount: function (db, phoneOrKey, meta) {
      return getOrCreatePatient(db, phoneOrKey, meta);
    },
    addAdminEntity: addAdminEntity,
    toggleAdminEntity: toggleAdminEntity,
    deleteAdminEntity: deleteAdminEntity,
    subscribe: subscribe,
    today: function () { return "2026-11-28"; }
  };
})(window);
