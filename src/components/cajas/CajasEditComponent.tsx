import React, { useEffect, useState } from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import CajasService from '../../services/CajasService';
import { Cajas } from './ICajas';

interface Props {
  caja: Cajas | null;
  soloLectura: boolean;
  onSuccess: () => void;
}

const CajasEditComponent: React.FC<Props> = ({
  caja,
  soloLectura,
  onSuccess
}) => {

  const [formCaja, setFormCaja] = useState<Cajas>({
    codigo: '',
    descripcion: '',
    active: true
  });

  const [loading, setLoading] = useState(false);

  /* ===============================
     CARGAR DATOS EN EDICIÓN
  ================================ */
  useEffect(() => {
    if (caja) {
      setFormCaja({ ...caja });
    } else {
      setFormCaja({
        codigo: '',
        descripcion: '',
        active: true
      });
    }
  }, [caja]);

  /* ===============================
     GUARDAR
  ================================ */
  const guardar = async () => {
    try {
      setLoading(true);

      if (formCaja.id) {
        await CajasService.actualizarCaja(formCaja);
      } else {
        await CajasService.crearCaja(formCaja);
      }

      onSuccess();
    } catch (error) {
      console.error('Error al guardar caja', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid formgrid p-fluid">

      <div className="field col-12">
        <label>Código</label>
        <InputText
          value={formCaja.codigo}
          disabled={soloLectura}
          required={true}
          maxLength={3}
          onChange={(e) =>
            setFormCaja({ ...formCaja, codigo: e.target.value })
          }
        />
      </div>

      <div className="field col-12">
        <label>Descripción</label>
        <InputText
          value={formCaja.descripcion}
          disabled={soloLectura}
          required={true}
          maxLength={10}
          onChange={(e) =>
            setFormCaja({ ...formCaja, descripcion: e.target.value })
          }
        />
      </div>

      {!soloLectura && (
        <div className="field col-12 flex justify-content-end gap-2 mt-4">
          <Button
            label="Guardar"
            icon="pi pi-save"
            loading={loading}
            className="p-button-success"
            onClick={guardar}
          />
        </div>
      )}
    </div>
  );
};

export default CajasEditComponent;
