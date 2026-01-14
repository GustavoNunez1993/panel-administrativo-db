import React, { useEffect, useState } from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import FilialService from '../../services/FilialService';
import { Filial } from './IFilial';

interface Props {
  filial: Filial | null;
  soloLectura: boolean;
  onSuccess: () => void;
}

const FilialEditComponent: React.FC<Props> = ({
  filial,
  soloLectura,
  onSuccess
}) => {

  const [FormFilial, setFormFilial] = useState<Filial>({
    codigo: '',
    descripcion: '',
    active: true
  });

  const [loading, setLoading] = useState(false);

  /* ===============================
     CARGAR DATOS EN EDICIÓN
  ================================ */
  useEffect(() => {
    if (filial) {
      setFormFilial({ ...filial });
    } else {
      setFormFilial({
        codigo: '',
        descripcion: '',
        active: true
      });
    }
  }, [filial]);

  /* ===============================
     GUARDAR
  ================================ */
  const guardar = async () => {
    try {
      setLoading(true);

      if (FormFilial.id) {
        await FilialService.actualizarFilial(FormFilial);
      } else {
        await FilialService.crearFilial(FormFilial);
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
          value={FormFilial.codigo}
          disabled={soloLectura}
          required={true}
          maxLength={3}
          onChange={(e) =>
            setFormFilial({ ...FormFilial, codigo: e.target.value })
          }
        />
      </div>

      <div className="field col-12">
        <label>Descripción</label>
        <InputText
          value={FormFilial.descripcion}
          disabled={soloLectura}
          required={true}
          maxLength={10}
          onChange={(e) =>
            setFormFilial({ ...FormFilial, descripcion: e.target.value })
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

export default FilialEditComponent;
