import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';

type ConfirmDialogProps = {
  open: boolean;
  titulo: string;
  descricao?: string;
  onConfirm: () => void;
  onClose: () => void;
  confirmLabel?: string;
};

export function ConfirmDialog({
  open,
  titulo,
  descricao,
  onConfirm,
  onClose,
  confirmLabel = 'Confirmar'
}: ConfirmDialogProps) {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{titulo}</DialogTitle>
      {descricao && (
        <DialogContent>
          <DialogContentText>{descricao}</DialogContentText>
        </DialogContent>
      )}
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button onClick={onConfirm} color="error" variant="contained">
          {confirmLabel}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
