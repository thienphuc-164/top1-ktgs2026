/* ===================================================================
   TYPING.JS - MÀN HỌC THUỘC (gõ chữ)
   Nạp SAU main.js. Dùng từ main.js: boDauAm(), khopGoChu(), confetti (thư viện ngoài).
   Việc chấm đúng/sai nằm hết trong khopGoChu() (main.js); file này chỉ lo giao diện + luồng gõ.

   khoiTaoGoChu({ cacCau, soCau, sach, chuong })
     trả về { vao, roi, cuonXuongCuoi, render }
       vao()            : gọi khi chuyển sang tab Học thuộc (mở bàn phím)
       roi()            : gọi khi rời tab (đóng bàn phím)
       cuonXuongCuoi()  : cuộn vùng chữ xuống cuối (dùng khi bàn phím điện thoại đổi kích thước)
   =================================================================== */
function khoiTaoGoChu(ctx) {
    const { cacCau, soCau, sach, chuong } = ctx;

    /* ---------- Tham chiếu giao diện ---------- */
    const viewHoc = document.getElementById('view-hoc');
    const noiDungHoc = document.getElementById('noi-dung-hoc');
    const sanKhau = document.getElementById('san-khau');
    const inputTu = document.getElementById('input-tu');
    const dongDangGo = document.getElementById('dong-dang-go');
    const chuDangGo = document.getElementById('chu-dang-go');
    const thongBaoKetThuc = document.getElementById('thong-bao-ket-thuc');
    const tomTat = document.getElementById('tom-tat');
    const soLanSaiEl = document.getElementById('so-lan-sai');
    const btnChoiLai = document.getElementById('btn-choi-lai');
    const chonTu = document.getElementById('chon-tu');
    const chonDen = document.getElementById('chon-den');
    const btnCaDoan = document.getElementById('btn-ca-doan');
    const btnLamLai = document.getElementById('btn-lam-lai');
    const btnOChu = document.getElementById('btn-o-chu');   // nút bật/tắt ô chữ

    /* ---------- Trạng thái ---------- */
    let cacTu = [];           // mỗi phần tử: {element, base, cau, sai}
    let tuHienTaiIndex = 0;   // từ đang chờ gõ
    let daXong = false;
    let soLanSai = 0;         // số lần gõ sai trong lượt học hiện tại
    let hienOChu = false;     // hiện từ chưa gõ của câu hiện tại thành ô trống (gạch chân)

    /* ---------- Ô nhập ẩn ---------- */
    function datLaiInput() {
        inputTu.value = '';
        chuDangGo.textContent = '';
    }

    function focusNhap() {
        if (daXong) return;
        inputTu.focus();
    }

    inputTu.addEventListener('focus', () => dongDangGo.classList.add('dang-go'));
    inputTu.addEventListener('blur', () => {
        if (inputTu.value === '') dongDangGo.classList.remove('dang-go');
    });

    // Chạm vào khoảng trống trong màn Học thuộc để mở bàn phím
    viewHoc.addEventListener('click', (e) => {
        if (e.target.closest('button, select, label')) return;
        focusNhap();
    });

    /* ---------- Chọn câu ---------- */
    function dienChon() {
        for (let n = 1; n <= soCau; n++) {
            chonTu.appendChild(new Option(n, n));
            chonDen.appendChild(new Option(n, n));
        }
        chonTu.value = 1;
        chonDen.value = 1;
    }

    chonTu.addEventListener('change', () => {
        if (+chonTu.value > +chonDen.value) chonDen.value = chonTu.value;
        renderHoc();
    });

    chonDen.addEventListener('change', () => {
        if (+chonDen.value < +chonTu.value) chonTu.value = chonDen.value;
        renderHoc();
    });

    btnCaDoan.addEventListener('click', () => {
        chonTu.value = 1;
        chonDen.value = soCau;
        renderHoc();
        focusNhap();
    });

    btnLamLai.addEventListener('click', () => { renderHoc(); focusNhap(); });
    btnChoiLai.addEventListener('click', () => { renderHoc(); focusNhap(); });

    /* ---------- Hiển thị ---------- */
    function cuonXuongCuoi() {
        noiDungHoc.scrollTop = noiDungHoc.scrollHeight;
    }

    /** Dựng lại các từ của đoạn đã chọn và đặt mọi thứ về ban đầu. */
    function renderHoc() {
        noiDungHoc.innerHTML = '';
        cacTu = [];
        tuHienTaiIndex = 0;
        daXong = false;
        soLanSai = 0;

        sanKhau.classList.remove('hidden');
        thongBaoKetThuc.classList.add('hidden');
        datLaiInput();

        const tu = +chonTu.value, den = +chonDen.value;
        for (let n = tu; n <= den; n++) {
            const divCau = document.createElement('div');
            divCau.className = 'cau-hoc';

            cacCau[n - 1].split(/\s+/).forEach(chu => {
                const base = boDauAm(chu);
                if (base === '') return; // bỏ qua ký hiệu đứng riêng

                const span = document.createElement('span');
                span.textContent = chu;
                divCau.appendChild(span);

                cacTu.push({ element: span, base, cau: n, sai: false });
            });
            noiDungHoc.appendChild(divCau);
        }

        capNhatUI();
    }

    /** Cập nhật màu/độ mờ từng từ. Nếu bật "ô chữ": từ chưa gõ của câu hiện tại hiện thành ô trống. */
    function capNhatUI() {
        const cauHienTai = cacTu[tuHienTaiIndex] ? cacTu[tuHienTaiIndex].cau : -1;
        cacTu.forEach((item, i) => {
            const oTrong = hienOChu && item.cau === cauHienTai;
            if (i < tuHienTaiIndex) {
                item.element.className = 'tu-hoc mo-di';
            } else if (i === tuHienTaiIndex) {
                item.element.className = item.sai ? 'tu-hoc sai-mau-do'
                    : oTrong ? 'tu-hoc o-trong' : 'tu-hoc hien-tai';
            } else {
                item.element.className = oTrong ? 'tu-hoc o-trong' : 'tu-hoc chua-go';
            }
        });
        cuonXuongCuoi();
    }

    /** Bật/tắt ô chữ. "luu" = true thì nhớ lựa chọn cho lần mở sau. */
    function datOChu(bat, luu) {
        hienOChu = bat;
        btnOChu.textContent = bat ? 'Ô chữ: Bật' : 'Ô chữ: Tắt';
        btnOChu.classList.toggle('dang-bat', bat);
        if (luu) {
            try { localStorage.setItem('hocOChu', bat ? '1' : '0'); } catch (e) {}
        }
        capNhatUI();
    }

    btnOChu.addEventListener('click', () => { datOChu(!hienOChu, true); focusNhap(); });

    /* ---------- Xử lý gõ ---------- */
    inputTu.addEventListener('input', () => {
        if (daXong) return;

        const giaTri = inputTu.value;
        const item = cacTu[tuHienTaiIndex];

        // Đang gõ lại: ẩn chữ đỏ nhắc bài
        if (item.sai && giaTri.trim() !== '') {
            item.sai = false;
            capNhatUI();
        }

        // Chưa bấm phím cách: chỉ hiển thị chữ đang gõ
        if (!/\s$/.test(giaTri)) {
            chuDangGo.textContent = giaTri;
            return;
        }

        // Đã bấm phím cách
        const daGo = giaTri.trim();
        datLaiInput();
        if (daGo === '') return;

        if (khopGoChu(daGo, item.base)) {       // khopGoChu nằm trong main.js (luật cố định, không có Dễ/Khó)
            tuHienTaiIndex++;
            capNhatUI();
            if (tuHienTaiIndex >= cacTu.length) hoanThanh();
        } else {
            // Sai: đếm lần sai, hiện chữ gốc màu đỏ để người dùng nhớ lại
            soLanSai++;
            item.sai = true;
            capNhatUI();
        }
    });

    function hoanThanh() {
        daXong = true;
        inputTu.blur();
        sanKhau.classList.add('hidden');
        thongBaoKetThuc.classList.remove('hidden');

        const a = +chonTu.value, b = +chonDen.value;
        tomTat.textContent = a === b
            ? `${sach} ${chuong}:${a}`
            : `${sach} ${chuong}:${a}-${b}`;

        if (soLanSaiEl) {
            soLanSaiEl.textContent = soLanSai === 0
                ? 'Không sai lần nào 🎉'
                : `Số lần sai: ${soLanSai}`;
        }

        if (typeof confetti === 'function') {
            confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
        }
    }

    /* ---------- Khởi động ---------- */
    let oChuDaLuu = false;
    try { oChuDaLuu = localStorage.getItem('hocOChu') === '1'; } catch (e) {} // khôi phục lựa chọn ô chữ
    datOChu(oChuDaLuu, false);

    dienChon();
    renderHoc();

    return {
        vao() { focusNhap(); cuonXuongCuoi(); },
        roi() { inputTu.blur(); },
        cuonXuongCuoi,
        render: renderHoc
    };
}
