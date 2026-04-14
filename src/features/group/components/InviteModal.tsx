import { useState } from 'react';
import { Modal } from '@/components/Modal';
import { Input } from '@/components/Input';
import { Button } from '@/components/Button';
import { Copy, Check } from 'lucide-react';
import { useCreateInvite } from '../hooks/useStudents';
import type { Invite } from '@/types';

interface InviteModalProps {
  open: boolean;
  onClose: () => void;
}

export function InviteModal({ open, onClose }: InviteModalProps) {
  const [name, setName] = useState('');
  const [invite, setInvite] = useState<Invite | null>(null);
  const [copied, setCopied] = useState(false);
  const createInvite = useCreateInvite();

  const handleCreate = () => {
    if (!name.trim()) return;
    createInvite.mutate(name, {
      onSuccess: (data) => {
        setInvite(data);
      },
    });
  };

  const inviteUrl = invite
    ? `${window.location.origin}/register/${invite.token}`
    : '';

  const handleCopy = async () => {
    await navigator.clipboard.writeText(inviteUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClose = () => {
    setName('');
    setInvite(null);
    setCopied(false);
    onClose();
  };

  return (
    <Modal open={open} onClose={handleClose} title="Пригласить студента">
      {!invite ? (
        <div className="flex flex-col gap-4">
          <Input
            label="Имя студента"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Фамилия Имя Отчество"
          />
          <Button
            onClick={handleCreate}
            disabled={!name.trim() || createInvite.isPending}
          >
            {createInvite.isPending ? 'Создание...' : 'Создать ссылку'}
          </Button>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <p className="text-sm text-text-muted">
            Ссылка для <span className="text-text">{invite.invitedName}</span>:
          </p>
          <div className="flex items-center gap-2">
            <input
              readOnly
              value={inviteUrl}
              className="flex-1 rounded-lg border border-border bg-bg px-3 py-2 text-xs text-text"
            />
            <Button size="sm" variant="outline" onClick={handleCopy}>
              {copied ? <Check size={14} /> : <Copy size={14} />}
            </Button>
          </div>
          <p className="text-xs text-text-muted">
            Ссылка действительна 48 часов
          </p>
          <Button variant="ghost" onClick={handleClose}>
            Закрыть
          </Button>
        </div>
      )}
    </Modal>
  );
}
