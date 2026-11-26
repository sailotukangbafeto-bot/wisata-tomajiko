
import { useState } from 'react';
import { supabase } from './supabase';
import {
  ArrowLeft, BookUser, MapPin, Users,
  UserRound, CheckCircle, LoaderCircle
} from 'lucide-react';
import './BukuTamu.css';

export default function BukuTamu({ onBack }) {
  const [form, setForm] = useState({
    name: '',
    address: '',
    crew_count: '',
    male_count: '',
    female_count: ''
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  const updateForm = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const male = Number(form.male_count || 0);
  const female = Number(form.female_count || 0);
  const crew = Number(form.crew_count || 0);

  const submitForm = async (e) => {
    e.preventDefault();
    setMessage('');
    setSuccess(false);

    if (!form.name.trim() || !form.address.trim()) {
      setMessage('Nama dan alamat wajib diisi.');
      return;
    }

    if (
      !Number.isInteger(crew) ||
      !Number.isInteger(male) ||
      !Number.isInteger(female) ||
      crew < 1 || male < 0 || female < 0
    ) {
      setMessage('Masukkan jumlah orang dengan angka yang benar.');
      return;
    }

    if (male + female !== crew) {
      setMessage(
        'Jumlah laki-laki dan perempuan harus sama dengan jumlah crew.'
      );
      return;
    }

    setLoading(true);

    const { error } = await supabase
      .from('tomajiko_visitors')
      .insert([{
        name: form.name.trim(),
        address: form.address.trim(),
        crew_count: crew,
        male_count: male,
        female_count: female
      }]);

    setLoading(false);

    if (error) {
      console.error('Supabase error:', error);
      setMessage(
        'Data belum berhasil disimpan. Silakan coba kembali.'
      );
      return;
    }

    setSuccess(true);
    setMessage('Terima kasih! Data kunjungan Anda berhasil dicatat.');

    setForm({
      name: '',
      address: '',
      crew_count: '',
      male_count: '',
      female_count: ''
    });
  };

  return (
    <div className="guestbook-page">

      <header className="guestbook-header">
        <button
          type="button"
          className="guestbook-back"
          onClick={onBack}
        >
          <ArrowLeft size={19} />
          Kembali ke Website
        </button>

        <div className="guestbook-brand">
          <BookUser size={27} />
          <div>
            <strong>WISATA TOMAJIKO</strong>
            <small>PULAU HIRI · KOTA TERNATE</small>
          </div>
        </div>
      </header>

      <main className="guestbook-container">

        <div className="guestbook-icon">
          <BookUser size={35} />
        </div>

        <span className="guestbook-label">
          DIGITAL VISITOR MANAGEMENT
        </span>

        <h1>Buku Tamu Digital</h1>

        <p className="guestbook-description">
          Selamat datang di Kampung Wisata Tomajiko.
          Silakan isi data kunjungan Anda dan rombongan.
        </p>

        <form onSubmit={submitForm}>

          <div className="guestbook-field">
            <label>Nama Pengunjung / Ketua Rombongan</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={updateForm}
              placeholder="Masukkan nama lengkap"
              maxLength={150}
              required
            />
          </div>

          <div className="guestbook-field">
            <label>Alamat Asal</label>
            <input
              type="text"
              name="address"
              value={form.address}
              onChange={updateForm}
              placeholder="Desa, Kecamatan, Kabupaten/Kota"
              maxLength={250}
              required
            />
          </div>

          <div className="guestbook-field">
            <label>Jumlah Crew / Rombongan</label>
            <div className="guestbook-input-icon">
              <Users size={19} />
              <input
                type="number"
                name="crew_count"
                value={form.crew_count}
                onChange={updateForm}
                placeholder="Jumlah seluruh pengunjung"
                min="1"
                step="1"
                required
              />
            </div>
          </div>

          <div className="guestbook-gender">
            <h3>Komposisi Jenis Kelamin</h3>

            <div className="gender-row">
              <div className="gender-title">
                <UserRound size={20} />
                <span>Laki-laki</span>
              </div>
              <input
                type="number"
                name="male_count"
                value={form.male_count}
                onChange={updateForm}
                placeholder="0"
                min="0"
                step="1"
                required
              />
            </div>

            <div className="gender-row">
              <div className="gender-title">
                <UserRound size={20} />
                <span>Perempuan</span>
              </div>
              <input
                type="number"
                name="female_count"
                value={form.female_count}
                onChange={updateForm}
                placeholder="0"
                min="0"
                step="1"
                required
              />
            </div>

            <div className="guestbook-total">
              <span>Total komposisi</span>
              <strong>{male + female} / {crew || 0} orang</strong>
            </div>
          </div>

          {message && (
            <div className={
              success
                ? 'guestbook-message success'
                : 'guestbook-message error'
            }>
              {success && <CheckCircle size={20} />}
              {message}
            </div>
          )}

          <button
            type="submit"
            className="guestbook-submit"
            disabled={loading}
          >
            {loading ? (
              <>
                <LoaderCircle size={20} className="guestbook-spinner" />
                Menyimpan Data...
              </>
            ) : (
              <>
                Kirim Buku Tamu
                <CheckCircle size={19} />
              </>
            )}
          </button>

        </form>

        <div className="guestbook-footer">
          <MapPin size={15} />
          Tomajiko · Pulau Hiri · Kota Ternate
        </div>

      </main>
    </div>
  );
}
