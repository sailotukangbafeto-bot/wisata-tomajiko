
import { useState } from 'react';
import { supabase } from './supabase';
import { LockKeyhole, CheckCircle, LoaderCircle } from 'lucide-react';

export default function ResetPassword() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  const handleReset = async (e) => {
    e.preventDefault();
    setMessage('');
    setSuccess(false);

    if (password.length < 8) {
      setMessage('Password minimal 8 karakter.');
      return;
    }

    if (password !== confirmPassword) {
      setMessage('Konfirmasi password tidak sama.');
      return;
    }

    setLoading(true);

    const { data: { session } } =
      await supabase.auth.getSession();

    if (!session) {
      setMessage('Sesi pemulihan tidak ditemukan. Silakan minta link reset password baru.');
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.updateUser({
      password: password
    });

    setLoading(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    setSuccess(true);
    setMessage('Password berhasil diperbarui. Silakan login kembali.');
    setPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="guestbook-page">
      <main className="guestbook-container">

        <div className="guestbook-icon">
          <LockKeyhole size={35} />
        </div>

        <span className="guestbook-label">
          ADMINISTRATOR
        </span>

        <h1>Reset Password</h1>

        <p className="guestbook-description">
          Buat password baru untuk Admin Wisata Tomajiko.
        </p>

        <form onSubmit={handleReset}>
          <div className="guestbook-field">
            <label>Password Baru</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimal 8 karakter"
              minLength={8}
              required
            />
          </div>

          <div className="guestbook-field">
            <label>Konfirmasi Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Ulangi password baru"
              required
            />
          </div>

          {message && (
            <div className={
              success
                ? 'guestbook-message success'
                : 'guestbook-message error'
            }>
              {success && <CheckCircle size={19} />}
              {message}
            </div>
          )}

          <button
            type="submit"
            className="guestbook-submit"
            disabled={loading || success}
          >
            {loading ? (
              <>
                <LoaderCircle size={19} />
                Menyimpan...
              </>
            ) : 'Simpan Password Baru'}
          </button>
        </form>

      </main>
    </div>
  );
}
