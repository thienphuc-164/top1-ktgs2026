/* ===================================================================
   MAIN.JS - FILE CHÍNH (nạp ĐẦU TIÊN)
   -------------------------------------------------------------------
   Cấu trúc 3 file JS:
     main.js    : dữ liệu câu + TỪ ĐIỂN + hàm so khớp khopAm() + giao diện chung
                  (sáng/tối, Dễ/Khó, chuyển tab, màn Đọc) + khởi động
     typing.js  : màn Học thuộc (gõ chữ)          -> khoiTaoGoChu()
     voice.js   : màn Trả bài (giọng nói) + mic   -> khoiTaoTraBai()

   typing.js (gõ chữ) gọi khopGoChu() - luật cố định, KHÔNG phụ thuộc Dễ/Khó.
   voice.js (giọng nói) gọi khopAm() - có chế độ Dễ/Khó.
   Muốn sửa luật chấm đúng/sai: chỉ sửa trong main.js (mục 2 và 3).

   Mục lục main.js:
     1. DỮ LIỆU        : sách, chương, các câu
     2. TỪ ĐIỂN        : TU_DIEN (chỗ để bạn thêm/bớt nhóm âm)
     3. SO KHỚP        : boDauAm, chế độ Khó, chế độ Dễ (từ điển), luật gõ chữ, khopAm
     4. GIAO DIỆN CHUNG: sáng/tối, Dễ/Khó, tab, màn Đọc, bàn phím điện thoại
     5. KHỞI ĐỘNG
   Debug: mở Console, gõ  khopAm('dang', 'vang')  để thử một cặp từ.
   =================================================================== */

/* ===================================================================
   1. DỮ LIỆU
   =================================================================== */
const SACH = 'Ê-phê-sô';
const CHUONG = 5;
const cacCau = [
    "Vậy anh em hãy trở nên kẻ bắt chước Đức Chúa Trời như con cái rất yêu dấu của Ngài;",
    "hãy bước đi trong sự yêu thương, cũng như Đấng Christ đã yêu thương anh em, và vì chúng ta phó chính mình Ngài cho Đức Chúa Trời làm của dâng và của tế lễ, như một thức hương có mùi thơm.",
    "Phàm những sự gian dâm, hoặc sự ô uế, hoặc sự tham lam, cũng chớ nên nói đến giữa anh em, theo như cách xứng đáng cho các thánh đồ.",
    "Chớ nói lời tục tỉu, chớ giễu cợt, chớ giả ngộ tầm phào, là những điều không đáng, nhưng thà cảm tạ ơn Chúa thì hơn.",
    "Vì anh em phải biết rõ rằng kẻ gian dâm, ô uế, tham lam, tức là kẻ thờ hình tượng, không một kẻ nào được dự phần kế nghiệp của nước Đấng Christ và Đức Chúa Trời.",
    "Đừng để cho ai lấy lời giả trá phỉnh dỗ anh em; vì ấy là nhân những điều đó mà cơn thạnh nộ của Đức Chúa Trời giáng trên các con bạn nghịch.",
    "Vậy, chớ có thông đồng điều chi với họ hết.",
    "Vả, lúc trước anh em đương còn tối tăm, nhưng bây giờ đã nên người sáng láng trong Chúa. Hãy bước đi như các con sáng láng;",
    "vì trái của sự sáng láng ở tại mọi điều nhân từ, công bình và thành thật.",
    "Hãy xét điều chi vừa lòng Chúa,",
    "và chớ dự vào công việc vô ích của sự tối tăm, thà quở trách chúng nó thì hơn;",
    "vì dầu nói đến điều mà những người đó làm cách kín giấu, cũng đã là hổ thẹn rồi.",
    "Nhưng hết thảy mọi sự đã bị quở trách đều được tỏ ra bởi sự sáng; phàm điều chi đã tỏ ra thì trở nên sự sáng vậy.",
    "Cho nên có chép rằng: Ngươi đương ngủ, hãy thức, hãy vùng dậy từ trong đám người chết, thì Đấng Christ sẽ chiếu sáng ngươi.",
    "Vậy, hãy giữ cho khéo về sự ăn ở của anh em, chớ xử mình như người dại dột, nhưng như người khôn ngoan.",
    "Hãy lợi dụng thì giờ, vì những ngày là xấu.",
    "Vậy chớ nên như kẻ dại dột, nhưng phải hiểu rõ ý muốn của Chúa là thế nào.",
    "Đừng say rượu, vì rượu xui cho luông tuồng; nhưng phải đầy dẫy Đức Thánh Linh.",
    "Hãy lấy ca vịnh, thơ thánh, và bài hát thiêng liêng mà đối đáp cùng nhau, và hết lòng hát mừng ngợi khen Chúa.",
    "Hãy thường thường nhân danh Đức Chúa Jêsus Christ chúng ta, vì mọi sự tạ ơn Đức Chúa Trời, là Cha chúng ta.",
    "Hãy kính sợ Đấng Christ mà vâng phục nhau.",
    "Hỡi kẻ làm vợ, phải vâng phục chồng mình như vâng phục Chúa,",
    "vì chồng là đầu vợ, khác nào Đấng Christ là đầu Hội thánh, Hội thánh là thân thể Ngài, và Ngài là Cứu Chúa của Hội thánh.",
    "Ấy vậy, như Hội thánh phục dưới Đấng Christ, thì đàn bà cũng phải phục dưới quyền chồng mình trong mọi sự.",
    "Hỡi người làm chồng, hãy yêu vợ mình, như Đấng Christ đã yêu Hội thánh, phó chính mình vì Hội thánh,",
    "để khiến Hội nên thánh sau khi lấy nước rửa và dùng Đạo làm cho Hội tinh sạch,",
    "đặng tỏ ra Hội thánh đầy vinh hiển, không vết, không nhăn, không chi giống như vậy, nhưng thánh sạch không chỗ trách được ở trước mặt Ngài.",
    "Cũng một thể ấy, chồng phải yêu vợ như chính thân mình. Ai yêu vợ mình thì yêu chính mình vậy.",
    "Vì chẳng hề có người nào ghét chính thân mình, nhưng nuôi nấng săn sóc nó như Đấng Christ đối với Hội thánh,",
    "vì chúng ta là các chi thể của thân Ngài.",
    "Vậy nên người đàn ông phải lìa cha mẹ mà dính díu với vợ mình, hai người cùng nên một thịt.",
    "Sự mầu nhiệm ấy là lớn, tôi nói về Đấng Christ và Hội thánh vậy.",
    "Thế thì mỗi người trong anh em phải yêu vợ mình như mình, còn vợ thì phải kính chồng."
];
const SO_CAU = cacCau.length;

/* ===================================================================
   2. TỪ ĐIỂN DUNG SAI (dùng cho chế độ DỄ)
   -------------------------------------------------------------------
   Mỗi dòng = 1 nhóm. Mọi chữ trong cùng nhóm được coi là MỘT chữ (chữ đầu dòng).
   - Viết có dấu hay không đều được (code tự bỏ dấu khi nạp).
   - Nhóm nào có chung 1 chữ (sau khi bỏ dấu) sẽ TỰ ĐỘNG gộp thành 1 nhóm lớn.
     Ví dụ: nhóm Y có "a", nhóm Ư có "â" -> cả hai nhóm gộp làm một.
     Ví dụ: "d" ở nhóm D và "d" ở nhóm Đ -> gộp làm một.
   - Muốn thêm: chỉ cần thêm chữ vào dòng có sẵn, hoặc thêm 1 dòng mới.
   =================================================================== */
const TU_DIEN = {
    /* Phụ âm đầu */
    dau: [
        ['b', 'p'],
        ['c', 'k'],
        ['d', 'z', 'j', 'gi', 'v', 'tr', 'ch'],
        ['g', 'gh', 'r'],
        ['h', 'qu', 'w', 'kh'],
        ['l', 'n'],
        ['m'],
        ['ph', 'f'],
        ['s', 'x'],
        ['t', 'th'],
        ['ng', 'ngh'],
        ['nh'],
        ['đ', 'd']
    ],

    /* Vần (cụm nguyên âm) */
    van: [
        ['y', 'a', 'e', 'i', 'y', 'iê', 'uyê', 'uy', 'ê', 'ô', 'ơ', 'o', 'oa'],
        ['ui', 'uôi', 'ui', 'ôi'],
        ['ưi', 'ươi', 'ơi', 'ưi'],
        ['iu', 'yêu', 'ưu', 'iu', 'ươu'],
        ['ay', 'ây', 'ay', 'ai'],
        ['ư', 'ă', 'â', 'ư', 'ươ'],
        ['au', 'ao', 'au']
    ],

    /* Phụ âm cuối */
    cuoi: [
        ['n', 'n', 'ng', 'nh', 'm'],
        ['c', 'c', 't', 'ch']
    ]
};

/* Cấu hình chế độ Dễ */
const CAU_HINH_DE = {
    // true  = rất dễ dãi: cùng phụ âm đầu + cùng phụ âm cuối là tính đúng, dù vần khác nhóm
    //         (vd "Chúa" ~ "cha", "lời" ~ "lau"). Đặt false nếu thấy quá dễ.
    // false = vần phải cùng nhóm trong TU_DIEN.
    choPhepLechVan: true
};

/* Từ máy hay nghe ra cách khác hẳn (khóa = từ mẫu đã bỏ dấu; giá trị = các cách nghe ra, đã bỏ dấu).
   Dùng cho cả hai chế độ. Gặp từ nào bị báo sai oan thì thêm vào đây. */
const PHIEN_AM_TU_DAC_BIET = {
    christ: ['crit', 'cris', 'crist', 'cristo', 'kito', 'kit', 'chris', 'crits'],
    jesus: ['giesu', 'jesu', 'giesus', 'giesut', 'jesut']
};

/* ===================================================================
   3. SO KHỚP
   =================================================================== */

/** Chế độ hiện tại (nút Dễ/Khó trên thanh trên cùng đổi giá trị này). */
const CHE_DO = { de: true };

/** Bỏ dấu thanh + dấu mũ/móc, đ -> d, chữ thường, bỏ ký tự khác chữ/số. Ví dụ "Trời," -> "troi". */
function boDauAm(s) {
    return String(s).toLowerCase().normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/[^a-z0-9]/g, '');
}

/* ------------------ 3a. CHẾ ĐỘ KHÓ (giữ nguyên như bản cũ) ------------------ */

/* Đặt false để tắt từng nhóm cho nghiêm hơn */
const PHIEN_AM = {
    trCh: true,    // tr ≈ ch            trời ~ chời
    sX: true,      // s ≈ x              sáng ~ xáng
    dGiRV: true,   // d ≈ gi ≈ r ≈ v     dậy ~ giậy ~ rậy ~ vậy,  dễ ~ giễ
    nL: true,      // n ≈ l              nên ~ lên
    kCQ: true,     // c ≈ k ≈ q(u)       cá ~ ká,  quê ~ cuê
    ghG: true,     // gh ≈ g, ngh ≈ ng   ghi ~ gi,  nghe ~ nge
    phF: true,     // ph ≈ f             phước ~ fước
    cuoiCT: true,  // -c ≈ -ch ≈ -t      các ~ cát ~ cách
    cuoiN: true,   // -n ≈ -ng ≈ -nh     dân ~ dâng ~ dânh,  anh ~ ăn
    songAm: true,  // iê/uô/ươ rút gọn trước -n/-c   tiên ~ tin,  được ~ đức
    eI: true,      // ê ≈ i trước -n/-c  tênh ~ tinh,  ếch ~ ích
    oU: true,      // ô/o ≈ u trước -n/-c   ông ~ ung,  cộc ~ cục
    chiuLechNguyenAm: true,    // chịu sai đúng 1 nguyên âm (cùng độ dài)   dân ~ dưng, dâng ~ dưng
    doDaiToiThieuChoLech: 3    // chỉ áp dụng khi khóa dài từ bấy nhiêu ký tự
};

/** Đưa một từ (đã bỏ dấu) về "khóa phát âm" của chế độ Khó. */
function khoaAm(base) {
    const C = PHIEN_AM;
    let s = base.replace(/y/g, 'i'); // y ≈ i

    /* --- Phụ âm đầu --- */
    if (C.dGiRV) s = s.replace(/^gi(?=[aeiou])/, 'd').replace(/^[rv]/, 'd');
    if (C.ghG) s = s.replace(/^ngh/, 'ng').replace(/^gh/, 'g');
    if (C.kCQ) s = s.replace(/^qu/, 'cu').replace(/^q/, 'c').replace(/^k(?!h)/, 'c');
    if (C.trCh) s = s.replace(/^tr/, 'ch');
    if (C.sX) s = s.replace(/^s/, 'x');
    if (C.nL) s = s.replace(/^l/, 'n');
    if (C.phF) s = s.replace(/^ph/, 'f');

    /* --- Âm cuối --- */
    if (C.cuoiCT) s = s.replace(/(ch|c|t)$/, 'c');
    if (C.cuoiN) s = s.replace(/(nh|ng|n)$/, 'n');

    /* --- Nguyên âm trước âm cuối n/c --- */
    if (C.songAm) s = s.replace(/uo(?=[nc]$)/, 'u').replace(/ie(?=[nc]$)/, 'i');
    if (C.eI) s = s.replace(/e(?=[nc]$)/, 'i');
    if (C.oU) s = s.replace(/o(?=[nc]$)/, 'u');
    return s;
}

/** Hai khóa cùng độ dài, chỉ khác đúng 1 vị trí và ở đó cả hai đều là nguyên âm? */
function lechMotNguyenAm(a, b) {
    if (a.length !== b.length) return false;
    let soKhac = 0;
    for (let i = 0; i < a.length; i++) {
        if (a[i] === b[i]) continue;
        if (!/[aeiou]/.test(a[i]) || !/[aeiou]/.test(b[i])) return false;
        soKhac++;
    }
    return soKhac === 1;
}

/** So khớp chế độ Khó. Cả hai tham số đã bỏ dấu. */
function khopKho(nghe, mau) {
    const kNghe = khoaAm(nghe), kMau = khoaAm(mau);
    if (kNghe === kMau) return true;
    return PHIEN_AM.chiuLechNguyenAm &&
           kMau.length >= PHIEN_AM.doDaiToiThieuChoLech &&
           lechMotNguyenAm(kNghe, kMau);
}

/* ------------------ 3b. CHẾ ĐỘ DỄ (dùng TU_DIEN) ------------------ */

/** Nạp một danh sách nhóm thành bảng tra: chữ (đã bỏ dấu) -> khóa của nhóm.
 *  Các nhóm có chung chữ sẽ được gộp (union-find). Khóa = chữ đầu dòng của nhóm đầu tiên trong cụm. */
function bienDichTuDien(cacNhom) {
    const cha = new Map();
    const tim = (x) => {
        while (cha.get(x) !== x) {
            cha.set(x, cha.get(cha.get(x)));
            x = cha.get(x);
        }
        return x;
    };

    const nhom = cacNhom.map(n => [...new Set(n.map(boDauAm))].filter(Boolean));
    nhom.forEach(n => n.forEach(m => { if (!cha.has(m)) cha.set(m, m); }));
    nhom.forEach(n => n.forEach(m => cha.set(tim(m), tim(n[0]))));

    const khoaCum = new Map();
    nhom.forEach(n => { const g = tim(n[0]); if (!khoaCum.has(g)) khoaCum.set(g, n[0]); });

    const bang = new Map();
    nhom.forEach(n => n.forEach(m => bang.set(m, khoaCum.get(tim(m)))));
    return bang;
}

const TD_DAU = bienDichTuDien(TU_DIEN.dau);
const TD_VAN = bienDichTuDien(TU_DIEN.van);
const TD_CUOI = bienDichTuDien(TU_DIEN.cuoi);

// Danh sách chữ, dài trước ngắn sau (để "ngh" được thử trước "ng", "ch" trước "c")
const dsDaiTruoc = (bang) => [...bang.keys()].sort((a, b) => b.length - a.length);
const DS_DAU = dsDaiTruoc(TD_DAU);
const DS_VAN = dsDaiTruoc(TD_VAN);

/** Khóa của cụm nguyên âm. Cụm không có trong từ điển (vd "ua", "oai") thì cắt dần từ trái, dài trước. */
function khoaVan(cum) {
    if (TD_VAN.has(cum)) return TD_VAN.get(cum);
    const phan = [];
    let i = 0;
    while (i < cum.length) {
        const t = DS_VAN.find(v => cum.startsWith(v, i));
        if (t) { phan.push(TD_VAN.get(t)); i += t.length; }
        else { phan.push(cum[i]); i++; }
    }
    return phan.join('+');
}

/** Tách một từ (đã bỏ dấu) thành {dau, van, cuoi}, mỗi phần đã đổi thành khóa nhóm. */
function phanTichAm(base) {
    // 1. Phụ âm đầu: thử chữ dài nhất khớp đầu từ
    const goc = DS_DAU.find(c => base.startsWith(c)) || '';
    let conLai = base.slice(goc.length);

    // "gi" + phụ âm (gì, gìn): chữ i vừa thuộc "gi" vừa là nguyên âm
    if (goc === 'gi' && !/^[aeiouy]/.test(conLai)) conLai = 'i' + conLai;

    // 2. Cụm nguyên âm = dãy nguyên âm liền nhau; phần còn lại = phụ âm cuối
    const m = /^[aeiouy]+/.exec(conLai);
    const cum = m ? m[0] : '';
    const cuoiTho = conLai.slice(cum.length);

    return {
        dau: goc ? TD_DAU.get(goc) : '',
        van: cum ? khoaVan(cum) : '',
        cuoi: TD_CUOI.has(cuoiTho) ? TD_CUOI.get(cuoiTho) : cuoiTho
    };
}

/** So khớp chế độ Dễ. Cả hai tham số đã bỏ dấu. */
function khopTuDien(nghe, mau) {
    const a = phanTichAm(nghe), b = phanTichAm(mau);
    if (a.dau !== b.dau || a.cuoi !== b.cuoi) return false;
    if (a.van === b.van) return true;
    return CAU_HINH_DE.choPhepLechVan && !!a.van && !!b.van;
}

/* ------------------ 3c. CHẤM CHO MÀN HỌC THUỘC (gõ chữ) ------------------ */
/* Màn Học thuộc KHÔNG dùng chế độ Dễ/Khó. Chỉ chấp nhận đúng 5 kiểu nhầm dưới đây
   (vẫn bỏ qua dấu thanh/dấu mũ/móc như trước vì gõ dấu trên điện thoại rất bất tiện).
   Bật/tắt từng kiểu bằng cách đặt true/false. */
const LUAT_GO_CHU = {
    sX: true,       // s ≈ x            (đầu từ)  sáng ~ xáng
    dGiD: true,     // d ≈ gi ≈ đ       (đầu từ)  dạy ~ giạy ~ đạy
    nghNg: true,    // ng ≈ ngh         (đầu từ)  nghe ~ nge
    cuoiNNg: true,  // -n ≈ -ng         (cuối từ) dân ~ dâng
    cuoiCT: true    // -c ≈ -t          (cuối từ) các ~ cát
};

/** Đưa một từ (đã bỏ dấu) về khóa của màn Học thuộc. */
function khoaGoChu(base) {
    const C = LUAT_GO_CHU;
    let s = base;

    /* --- Phụ âm đầu --- (đ đã thành d nhờ boDauAm) */
    if (C.nghNg) s = s.replace(/^ngh/, 'ng');
    if (C.dGiD) {
        s = s.replace(/^gi(?=[aeiouy])/, 'd');   // giáo -> dao
        s = s.replace(/^gi/, 'di');              // gì, gìn -> di, din (i vừa thuộc "gi" vừa là nguyên âm)
    }
    if (C.sX) s = s.replace(/^s/, 'x');

    /* --- Phụ âm cuối: chỉ xét khi đứng ngay sau nguyên âm (không đụng tới nh, ch) --- */
    if (C.cuoiNNg) s = s.replace(/([aeiouy])ng$/, '$1n');
    if (C.cuoiCT) s = s.replace(/([aeiouy])t$/, '$1c');
    return s;
}

/** Từ người dùng GÕ có khớp từ mẫu không? (dùng riêng cho typing.js)
 *  tuMauBase là từ mẫu ĐÃ bỏ dấu. */
function khopGoChu(tuGo, tuMauBase) {
    const go = boDauAm(tuGo);
    if (!go) return false;
    return go === tuMauBase || khoaGoChu(go) === khoaGoChu(tuMauBase);
}

/* ------------------ 3d. HÀM CHÍNH CHO TRẢ BÀI (giọng nói) ------------------ */

/** Từ người dùng nói/gõ (chữ thô, có dấu hay không đều được) có khớp từ mẫu không?
 *  tuMauBase là từ mẫu ĐÃ bỏ dấu (chính là "base" lưu trong typing.js / voice.js).
 *  Chế độ Dễ = mọi thứ chế độ Khó chấp nhận + luật từ điển. */
function khopAm(tuNghe, tuMauBase) {
    const nghe = boDauAm(tuNghe);
    if (!nghe) return false;
    if (nghe === tuMauBase) return true;                                     // trùng hẳn khi bỏ dấu
    if ((PHIEN_AM_TU_DAC_BIET[tuMauBase] || []).includes(nghe)) return true; // bảng từ đặc biệt
    if (khopKho(nghe, tuMauBase)) return true;                               // luật chế độ Khó
    return CHE_DO.de && khopTuDien(nghe, tuMauBase);                         // luật từ điển (chỉ chế độ Dễ)
}

/* ===================================================================
   4. GIAO DIỆN CHUNG
   =================================================================== */
const btnTheme = document.getElementById('btn-theme');
const btnCheDo = document.getElementById('btn-che-do');
const noiDungDoc = document.getElementById('noi-dung-doc');

const CAC_TAB = [
    { ten: 'doc',     btn: document.getElementById('btn-doc'),      view: document.getElementById('view-doc') },
    { ten: 'hoc',     btn: document.getElementById('btn-hoc'),      view: document.getElementById('view-hoc') },
    { ten: 'tra-bai', btn: document.getElementById('btn-tra-bai'),  view: document.getElementById('view-tra-bai') }
];

let goChu = null;   // màn Học thuộc (typing.js)
let traBai = null;  // màn Trả bài (voice.js)

/* ---------- Sáng / tối ---------- */
function apDungTheme(theme) {
    if (theme === 'dark') {
        document.documentElement.dataset.theme = 'dark';
        btnTheme.textContent = '☀';
    } else {
        delete document.documentElement.dataset.theme;
        btnTheme.textContent = '☾';
    }
}

btnTheme.addEventListener('click', () => {
    const moi = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    apDungTheme(moi);
    try { localStorage.setItem('theme', moi); } catch (e) {}
});

/* ---------- Dễ / Khó ---------- */
function datCheDo(de, luu) {
    CHE_DO.de = de;
    btnCheDo.textContent = de ? 'Dễ' : 'Khó';
    btnCheDo.classList.toggle('dang-bat', de);
    btnCheDo.title = de ? 'Chế độ Dễ: chấp nhận nhiều cách phát âm/viết sai' : 'Chế độ Khó: chấm nghiêm hơn';
    if (luu) {
        try { localStorage.setItem('cheDoDe', de ? '1' : '0'); } catch (e) {}
    }
}

btnCheDo.addEventListener('click', () => datCheDo(!CHE_DO.de, true));

/* ---------- Chuyển tab ---------- */
function chuyenTab(ten) {
    CAC_TAB.forEach(t => {
        t.btn.classList.toggle('active', t.ten === ten);
        t.view.classList.toggle('active', t.ten === ten);
    });
    if (ten !== 'hoc' && goChu) goChu.roi();          // rời Học thuộc: đóng bàn phím
    if (ten !== 'tra-bai' && traBai) traBai.dung();   // rời Trả bài: tắt mic
    if (ten === 'hoc' && goChu) goChu.vao();          // vào Học thuộc: mở bàn phím
    btnCheDo.classList.toggle('hidden', ten !== 'tra-bai'); // Dễ/Khó chỉ còn tác dụng ở Trả bài
}

CAC_TAB.forEach(t => t.btn.addEventListener('click', () => chuyenTab(t.ten)));

/* ---------- Màn Đọc ---------- */
function renderDoc() {
    noiDungDoc.innerHTML = '';
    cacCau.forEach((cau, i) => {
        const div = document.createElement('div');
        div.className = 'cau-doc';
        const so = document.createElement('span');
        so.className = 'so-cau';
        so.textContent = i + 1;
        div.appendChild(so);
        div.appendChild(document.createTextNode(cau));
        noiDungDoc.appendChild(div);
    });
}

/* ---------- Thích ứng khi bàn phím điện thoại mở ---------- */
function capNhatViewport() {
    const vv = window.visualViewport;
    const root = document.documentElement;
    root.style.setProperty('--app-h', (vv ? vv.height : window.innerHeight) + 'px');
    root.style.setProperty('--app-top', (vv ? vv.offsetTop : 0) + 'px');
    if (goChu) goChu.cuonXuongCuoi();
}

if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', capNhatViewport);
    window.visualViewport.addEventListener('scroll', capNhatViewport);
}
window.addEventListener('resize', capNhatViewport);

/* ===================================================================
   5. KHỞI ĐỘNG
   Chạy sau khi typing.js và voice.js đã nạp xong (DOMContentLoaded).
   =================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    const ctx = { cacCau, soCau: SO_CAU, sach: SACH, chuong: CHUONG };

    apDungTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

    let de = true; // mặc định: Dễ
    try { if (localStorage.getItem('cheDoDe') === '0') de = false; } catch (e) {}
    datCheDo(de, false);
    btnCheDo.classList.add('hidden'); // tab mặc định là Đọc

    renderDoc();
    goChu = khoiTaoGoChu(ctx);
    traBai = khoiTaoTraBai(ctx);
    capNhatViewport();
});
