
import { useEffect, useState } from 'react';
import { supabase } from './supabase';
import * as XLSX from 'xlsx-js-style';

import {
  LockKeyhole,
  LogIn,
  LogOut,
  Download,
  Users,
  CalendarDays,
  UserRound,
  FileSpreadsheet,
  RefreshCw
} from 'lucide-react';

import './AdminPanel.css';

const TABLE = 'tomajiko_visitors';
const PAGE_SIZE = 1000;

const formatTanggal = (value) => {
  if (!value) return '-';

  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Jayapura'
  }).format(new Date(value));
};

const formatBulan = (value) => {
  if (!value) return '-';

  return new Intl.DateTimeFormat('id-ID', {
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Jayapura'
  }).format(new Date(value));
};

const tanggalISO = (value) => {
  if (!value) return '';

  const date = new Date(value);
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jayapura',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(date);

  const get = (type) => parts.find(p => p.type === type)?.value;

  return `${get('year')}-${get('month')}-${get('day')}`;
};

export default function AdminPanel({ onBack }) {
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [visitors, setVisitors] = useState([]);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (mounted) setSession(data.session);
    });

    const { data: listener } =
      supabase.auth.onAuthStateChange((_event, newSession) => {
        setSession(newSession);
      });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const login = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    setLoading(false);

    if (error) {
      setMessage('Login gagal. Periksa email dan password Anda.');
    }
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setVisitors([]);
    setPassword('');
  };

  const loadData = async () => {
    setDataLoading(true);
    setMessage('');

    try {
      let allData = [];
      let from = 0;

      while (true) {
        let query = supabase
          .from(TABLE)
          .select('id, created_at, name, address, crew_count, male_count, female_count')
          .order('created_at', { ascending: false })
          .range(from, from + PAGE_SIZE - 1);

        if (startDate) {
          query = query.gte(
            'created_at',
            `${startDate}T00:00:00+09:00`
          );
        }

        if (endDate) {
          query = query.lte(
            'created_at',
            `${endDate}T23:59:59.999+09:00`
          );
        }

        const { data, error } = await query;

        if (error) throw error;

        allData = allData.concat(data || []);

        if (!data || data.length < PAGE_SIZE) break;

        from += PAGE_SIZE;
      }

      setVisitors(allData);

      if (allData.length === 0) {
        setMessage('Belum ada data kunjungan pada periode tersebut.');
      }
        } catch (error) {
      console.error('DETAIL ERROR DASHBOARD:', {
        message: error.message,
        code: error.code,
        details: error.details,
        hint: error.hint
      });

      setMessage(
        `Gagal mengambil data: ${error.message}`
      );
    } finally {
      setDataLoading(false);
    }
  };

  useEffect(() => {
    if (session) loadData();
  }, [session]);

  const totalCrew = visitors.reduce(
    (sum, item) => sum + Number(item.crew_count || 0), 0
  );

  const totalMale = visitors.reduce(
    (sum, item) => sum + Number(item.male_count || 0), 0
  );

  const totalFemale = visitors.reduce(
    (sum, item) => sum + Number(item.female_count || 0), 0
  );

  const createStyle = (cell, style) => {
    cell.s = style;
    return cell;
  };

  const titleStyle = {
    font: { bold: true, color: { rgb: 'FFFFFF' }, sz: 15 },
    fill: { fgColor: { rgb: '174B3A' } },
    alignment: { horizontal: 'center', vertical: 'center' }
  };

  const subtitleStyle = {
    font: { bold: true, color: { rgb: '174B3A' }, sz: 11 },
    alignment: { horizontal: 'center' }
  };

  const headerStyle = {
    font: { bold: true, color: { rgb: 'FFFFFF' } },
    fill: { fgColor: { rgb: '247451' } },
    alignment: {
      horizontal: 'center',
      vertical: 'center',
      wrapText: true
    },
    border: {
      top: { style: 'thin', color: { rgb: '174B3A' } },
      bottom: { style: 'thin', color: { rgb: '174B3A' } },
      left: { style: 'thin', color: { rgb: 'D5E5DC' } },
      right: { style: 'thin', color: { rgb: 'D5E5DC' } }
    }
  };

  const cellStyle = {
    alignment: { vertical: 'center' },
    border: {
      top: { style: 'thin', color: { rgb: 'D9E2DC' } },
      bottom: { style: 'thin', color: { rgb: 'D9E2DC' } },
      left: { style: 'thin', color: { rgb: 'D9E2DC' } },
      right: { style: 'thin', color: { rgb: 'D9E2DC' } }
    }
  };

 
const addTitle = (ws, lastColumn) => {
  const last = XLSX.utils.encode_col(lastColumn);

  // Penggabungan sel menggunakan format SheetJS
  ws['!merges'] = [
    XLSX.utils.decode_range(`A1:${last}1`),
    XLSX.utils.decode_range(`A2:${last}2`),
    XLSX.utils.decode_range(`A3:${last}3`),
    XLSX.utils.decode_range(`A4:${last}4`)
  ];

  // Judul utama laporan
  ws['A1'] = createStyle(
    { t: 's', v: 'LAPORAN KUNJUNGAN WISATA' },
    titleStyle
  );

  // Identitas destinasi
  ws['A2'] = createStyle(
    { t: 's', v: 'KAMPUNG WISATA TOMAJIKO' },
    subtitleStyle
  );

  ws['A3'] = createStyle(
    { t: 's', v: 'PULAU HIRI - KOTA TERNATE' },
    subtitleStyle
  );

  // Tinggi baris
  ws['!rows'] = [
    { hpt: 30 },
    { hpt: 22 },
    { hpt: 20 },
    { hpt: 20 }
  ];
};
function addSectionHeading(ws, lastColumn, row, title) {
  const last = XLSX.utils.encode_col(lastColumn);

  // Menyiapkan penggabungan sel
  ws['!merges'] = ws['!merges'] || [];

  ws['!merges'].push(
    XLSX.utils.decode_range(`A${row}:${last}${row}`)
  );

  // Menulis judul dengan posisi rata tengah
  const cellRef = `A${row}`;

  ws[cellRef] = {
    t: 's',
    v: title,
    s: {
      ...subtitleStyle,
      alignment: {
        ...(subtitleStyle.alignment || {}),
        horizontal: 'center',
        vertical: 'center'
      }
    }
  };
}
  
const downloadExcel = () => {
  if (!visitors.length) {
    setMessage('Tidak ada data untuk diunduh.');
    setMessageType('error');
    return;
  }

  try {
    const wb = XLSX.utils.book_new();

    // =====================================
    // SHEET 1: DATA KUNJUNGAN
    // =====================================

    const detailRows = visitors.map((item, index) => ({
      'Nomor': index + 1,
      'Tanggal Kunjungan': formatTanggal(item.created_at),
      'Nama Ketua Rombongan': item.name || '-',
      'Alamat Asal': item.address || '-',
      'Jumlah Rombongan': Number(item.crew_count || 0),
      'Laki-laki': Number(item.male_count || 0),
      'Perempuan': Number(item.female_count || 0)
    }));

    const ws1 = XLSX.utils.aoa_to_sheet([]);

    addTitle(ws1, 6);

    addSectionHeading(
      ws1, 6, 6, 'DATA SELURUH KUNJUNGAN'
    );

    XLSX.utils.sheet_add_json(ws1, detailRows, {
      origin: 'A8'
    });

    // Format header dan isi
    for (let c = 0; c < 7; c++) {
      const header = ws1[
        XLSX.utils.encode_cell({ r: 7, c })
      ];

      if (header) header.s = headerStyle;
    }

    detailRows.forEach((row, r) => {
      for (let c = 0; c < 7; c++) {
        const cell = ws1[
          XLSX.utils.encode_cell({ r: 8 + r, c })
        ];

        if (cell) cell.s = cellStyle;
      }
    });

    ws1['!cols'] = [
      { wch: 8 },
      { wch: 23 },
      { wch: 28 },
      { wch: 28 },
      { wch: 20 },
      { wch: 15 },
      { wch: 15 }
    ];

    ws1['!autofilter'] = {
      ref: `A8:G${8 + detailRows.length}`
    };

    XLSX.utils.book_append_sheet(
      wb, ws1, 'Data Kunjungan'
    );

    // =====================================
    // SHEET 2: REKAPITULASI BULANAN
    // =====================================

    const monthly = {};

    visitors.forEach(item => {
      const key = formatBulan(item.created_at);

      if (!monthly[key]) {
        monthly[key] = {
          bulan: key,
          rombongan: 0,
          pengunjung: 0,
          laki: 0,
          perempuan: 0
        };
      }

      monthly[key].rombongan += 1;
      monthly[key].pengunjung += Number(item.crew_count || 0);
      monthly[key].laki += Number(item.male_count || 0);
      monthly[key].perempuan += Number(item.female_count || 0);
    });

    // Data harus dibuat sebelum dimasukkan ke worksheet
    const monthlyRows = Object.values(monthly).map(
      (item, index) => ({
        'Nomor': index + 1,
        'Bulan dan Tahun': item.bulan,
        'Jumlah Rombongan': item.rombongan,
        'Total Pengunjung': item.pengunjung,
        'Laki-laki': item.laki,
        'Perempuan': item.perempuan
      })
    );

    const ws2 = XLSX.utils.aoa_to_sheet([]);

    addTitle(ws2, 5);

    addSectionHeading(
      ws2, 5, 6, 'REKAPITULASI KUNJUNGAN BULANAN'
    );

    XLSX.utils.sheet_add_json(ws2, monthlyRows, {
      origin: 'A8'
    });

    for (let c = 0; c < 6; c++) {
      const header = ws2[
        XLSX.utils.encode_cell({ r: 7, c })
      ];

      if (header) header.s = headerStyle;
    }

    monthlyRows.forEach((row, r) => {
      for (let c = 0; c < 6; c++) {
        const cell = ws2[
          XLSX.utils.encode_cell({ r: 8 + r, c })
        ];

        if (cell) cell.s = cellStyle;
      }
    });

    ws2['!cols'] = [
      { wch: 8 },
      { wch: 25 },
      { wch: 20 },
      { wch: 20 },
      { wch: 15 },
      { wch: 15 }
    ];

    XLSX.utils.book_append_sheet(
      wb, ws2, 'Rekap Bulanan'
    );

    // =====================================
    // SHEET 3: STATISTIK
    // =====================================

    const summaryRows = [
      {
        'Indikator': 'Jumlah Rombongan',
        'Total': visitors.length
      },
      {
        'Indikator': 'Total Pengunjung',
        'Total': totalCrew
      },
      {
        'Indikator': 'Pengunjung Laki-laki',
        'Total': totalMale
      },
      {
        'Indikator': 'Pengunjung Perempuan',
        'Total': totalFemale
      }
    ];

    const ws3 = XLSX.utils.aoa_to_sheet([]);

    addTitle(ws3, 1);

    addSectionHeading(
      ws3, 1, 6, 'RINGKASAN STATISTIK KUNJUNGAN'
    );

    // Memasukkan data statistik ke worksheet
    XLSX.utils.sheet_add_json(ws3, summaryRows, {
      origin: 'A8'
    });

    for (let c = 0; c < 2; c++) {
      const header = ws3[
        XLSX.utils.encode_cell({ r: 7, c })
      ];

      if (header) header.s = headerStyle;
    }

    summaryRows.forEach((row, r) => {
      for (let c = 0; c < 2; c++) {
        const cell = ws3[
          XLSX.utils.encode_cell({ r: 8 + r, c })
        ];

        if (cell) cell.s = cellStyle;
      }
    });

    ws3['!cols'] = [
      { wch: 32 },
      { wch: 20 }
    ];

    XLSX.utils.book_append_sheet(
      wb, ws3, 'Statistik'
    );

    // =====================================
    // PROSES DOWNLOAD
    // =====================================

    const periode = startDate || endDate
      ? `${startDate || 'Awal'}_sampai_${endDate || 'Terakhir'}`
      : 'Seluruh_Data';

    const fileName =
      `Laporan_Kunjungan_Tomajiko_${periode}.xlsx`;

    console.log('Data Excel:', {
      detail: detailRows.length,
      bulanan: monthlyRows.length,
      statistik: summaryRows.length,
      sheets: wb.SheetNames
    });

    XLSX.writeFile(wb, fileName, {
      bookType: 'xlsx',
      compression: true
    });

    setMessage('Laporan Excel berhasil dibuat dan diunduh.');
    setMessageType('success');

  } catch (error) {
    console.error('Gagal membuat Excel:', error);

    setMessage(
      'Gagal mengunduh Excel: ' + error.message
    );

    setMessageType('error');
  }
};

  if (!session) {
    return (
      <div className="admin-page">
        <div className="admin-login">
          <div className="admin-icon">
            <LockKeyhole size={35} />
          </div>

          <span>ADMINISTRATOR</span>
          <h1>Admin Buku Tamu</h1>
          <p>Wisata Kampung Tomajiko</p>

          <form onSubmit={login}>
            <label>Email Admin</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Masukkan email Admin"
              required
            />

            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Masukkan password"
              required
            />

            {message && <p className="admin-error">{message}</p>}

            <button type="submit" disabled={loading}>
              <LogIn size={19} />
              {loading ? 'Memproses...' : 'Login Admin'}
            </button>
          </form>

          <button
            className="admin-back"
            onClick={onBack}
            type="button"
          >
            Kembali ke Website
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="admin-dashboard">

        <header className="admin-top">
          <div>
            <span>ADMINISTRATOR</span>
            <h1>Dashboard Kunjungan</h1>
            <p>Kampung Wisata Tomajiko</p>
          </div>

          <button onClick={logout} className="admin-logout">
            <LogOut size={17} /> Keluar
          </button>
        </header>

        <section className="admin-stats">
          <div className="admin-stat">
            <Users />
            <span>Total Pengunjung</span>
            <strong>{totalCrew.toLocaleString('id-ID')}</strong>
            <small>Orang</small>
          </div>

          <div className="admin-stat">
            <CalendarDays />
            <span>Total Rombongan</span>
            <strong>{visitors.length.toLocaleString('id-ID')}</strong>
            <small>Rombongan</small>
          </div>

          <div className="admin-stat">
            <UserRound />
            <span>Laki-laki</span>
            <strong>{totalMale.toLocaleString('id-ID')}</strong>
            <small>Orang</small>
          </div>

          <div className="admin-stat">
            <UserRound />
            <span>Perempuan</span>
            <strong>{totalFemale.toLocaleString('id-ID')}</strong>
            <small>Orang</small>
          </div>
        </section>

        <section className="admin-filter">
          <h2>Filter Data Kunjungan</h2>

          <div className="admin-filter-fields">
            
<div>
  <label htmlFor="start-date">Tanggal Awal</label>
  <input
    id="start-date"
    type="date"
    value={startDate}
    max={endDate || undefined}
    onClick={(event) => {
      if (event.currentTarget.showPicker) {
        event.currentTarget.showPicker();
      }
    }}
    onChange={(event) => setStartDate(event.target.value)}
  />
</div>

<div>
  <label htmlFor="end-date">Tanggal Akhir</label>
  <input
    id="end-date"
    type="date"
    value={endDate}
    min={startDate || undefined}
    onClick={(event) => {
      if (event.currentTarget.showPicker) {
        event.currentTarget.showPicker();
      }
    }}
    onChange={(event) => setEndDate(event.target.value)}
  />
</div>

            <button onClick={loadData} disabled={dataLoading}>
              <RefreshCw size={17} />
              {dataLoading ? 'Memuat...' : 'Terapkan Filter'}
            </button>
          </div>

          <button
            className="admin-reset"
            onClick={() => {
              setStartDate('');
              setEndDate('');
            }}
            type="button"
          >
            Reset tanggal
          </button>
        </section>

        <section className="admin-report">
          <div>
            <h2>Unduh Laporan Excel</h2>
            <p>
              Laporan berisi data kunjungan, rekapitulasi bulanan,
              dan ringkasan statistik.
            </p>
          </div>

          <button
            className="admin-download"
            onClick={downloadExcel}
            disabled={!visitors.length}
          >
            <FileSpreadsheet size={21} />
            Download Excel (.xlsx)
            <Download size={18} />
          </button>
        </section>

        {message && <p className="admin-message">{message}</p>}

        <section className="admin-table-section">
          <h2>Daftar Data Kunjungan</h2>
          <p>
            Menampilkan {visitors.length.toLocaleString('id-ID')} data.
          </p>

          <div className="admin-table-scroll">
            <table>
              <thead>
                <tr>
                  <th>No.</th>
                  <th>Tanggal Kunjungan</th>
                  <th>Nama Ketua Rombongan</th>
                  <th>Alamat Asal</th>
                  <th>Jumlah</th>
                  <th>Laki-laki</th>
                  <th>Perempuan</th>
                </tr>
              </thead>

              <tbody>
                {visitors.map((item, index) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>
                    <td>{formatTanggal(item.created_at)}</td>
                    <td>{item.name}</td>
                    <td>{item.address}</td>
                    <td>{item.crew_count}</td>
                    <td>{item.male_count}</td>
                    <td>{item.female_count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <footer className="admin-footer">
          Sistem Informasi Kunjungan Wisata Tomajiko
        </footer>
      </div>
    </div>
  );
}
