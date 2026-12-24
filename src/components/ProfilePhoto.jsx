import { useRef, useState } from 'react';
import { Camera, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

async function makeAvatar(file) {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 8 * 1024 * 1024) {
    throw new Error('Choose a JPG, PNG or WebP image up to 8 MB.');
  }
  const image = await createImageBitmap(file);
  try {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 256;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#eef5de';
    ctx.fillRect(0, 0, 256, 256);
    const size = Math.min(image.width, image.height);
    ctx.drawImage(image, (image.width - size) / 2, (image.height - size) / 2, size, size, 0, 0, 256, 256);
    return canvas.toDataURL('image/jpeg', 0.82);
  } finally {
    image.close();
  }
}

export function PhotoPicker({ photo, onChange, busy, setBusy, disabled }) {
  const input = useRef(null);
  const [error, setError] = useState('');

  async function choose(event) {
    const file = event.target.files[0];
    if (!file) return;
    event.target.value = '';
    setError('');
    setBusy(true);
    try {
      onChange(await makeAvatar(file));
    } catch (err) {
      setError(err.name === 'Error' ? err.message : 'Could not read this image. Try another photo.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <fieldset disabled={busy || disabled}>
      <input hidden type="file" aria-label="Profile photo file" ref={input}
        accept="image/jpeg,image/png,image/webp" onChange={choose} />
      <div className="flex items-center gap-4">
        <button type="button" className="profile-preview" aria-label="Choose profile photo" onClick={() => input.current.click()}>
          {photo ? <img src={photo} alt="Profile preview" /> : <UserRound size={34} />}
          <Camera size={26} />
        </button>
        <div>
          <div className="flex gap-3 text-sm font-semibold">
            <button type="button" className="text-green-800 underline" onClick={() => input.current.click()}>
              {busy ? 'Preparing…' : photo ? 'Change photo' : 'Add photo'}
            </button>
            {photo && <button type="button" className="text-red-700" onClick={() => { onChange(''); setError(''); }}>Remove</button>}
          </div>
          <p className="text-xs text-gray-600 mt-1">JPG, PNG or WebP up to 8 MB</p>
        </div>
      </div>
      {error && <p role="alert" className="text-sm text-red-700 mt-2">{error}</p>}
    </fieldset>
  );
}

export default function ProfilePhoto() {
  const { user, updatePhoto } = useAuth();
  const dialog = useRef(null);
  const [photo, setPhoto] = useState('');
  const [busy, setBusy] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function save() {
    setSaving(true);
    setError('');
    try {
      const { data } = await api.put('/auth/profile-photo', { photo });
      updatePhoto(data.photo);
      dialog.current.close();
    } catch {
      setError('Could not save your photo. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <button className="citizen-photo" type="button" onClick={() => {
        setError('');
        setPhoto(user.photo || '');
        dialog.current.showModal();
      }}>
        <span className="profile-trigger">
          {user.photo ? <img src={user.photo} alt="" /> : user.name?.trim()[0]?.toUpperCase() || <UserRound size={18} />}
          <Camera size={22} />
        </span>
        {user.photo ? 'Edit profile photo' : 'Add profile photo'}
      </button>
      <dialog ref={dialog} aria-labelledby="profile-title" className="m-auto rounded-3xl p-6 w-96 backdrop:bg-black/50"
        onCancel={event => { if (saving || busy) event.preventDefault(); }}>
        <h2 id="profile-title" className="font-bold text-2xl">Profile photo</h2>
        <p className="text-sm text-gray-600 mb-6 break-words">{user.name}</p>
        <PhotoPicker photo={photo} onChange={setPhoto} busy={busy} setBusy={setBusy} disabled={saving} />
        {error && <p role="alert" className="text-red-700 text-sm mt-4">{error}</p>}
        <div className="flex justify-end items-center gap-5 mt-7 text-sm">
          <button disabled={saving || busy} onClick={() => dialog.current.close()}>Cancel</button>
          <button disabled={saving || busy || photo === (user.photo || '')} onClick={save}
            className="rounded-xl bg-green-900 py-2 px-5 text-white disabled:opacity-50">{saving ? 'Saving…' : 'Save changes'}</button>
        </div>
      </dialog>
    </>
  );
}
