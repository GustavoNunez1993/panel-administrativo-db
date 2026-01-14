import React, { useEffect } from 'react';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Button } from 'primereact/button';
import { Controller, useForm } from 'react-hook-form';
import { Toast } from 'primereact/toast';
import { useRef } from 'react';
import SolicitudesService from '../../services/SolicitudesService';
import { Solicitud } from './interfaces/ISolicitud';

interface SolicitudFormProps {
  onSuccess: () => void;
  solicitud?: Solicitud | null;
}

const SolicitudFormRechazoComponent: React.FC<SolicitudFormProps> = ({ onSuccess, solicitud }) => {
  const toast = useRef<Toast>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    defaultValues: {
      ruc: '',
      div: '',
      nombreCompleto: '',
      direccionParticular: '',
      correoElectronico: '',
      esFacturador: false,
      motivoUsoSolicitud: '',
      espectativaUsoApi: '',
      experienciaPrevia: '',
      nombreFantasia: '',
      celular: '',
      motivoRechazo:''
    },
  });

  useEffect(() => {
    if (solicitud) {
      reset(solicitud);
    }
  }, [solicitud, reset]);


  const onSubmit = async (data: any) => {
    try {
      if (solicitud?.id) {
        const response = await SolicitudesService.rechazarSolicitud(data);
        toast.current?.show({
          severity: 'success',
          summary: 'Éxito',
          detail: response.mensaje || 'Solicitud aprobada correctamente',
          life: 4000
        });
      }
      reset();
      onSuccess();
    } catch (error: any) {
      const message =
        error?.response?.data?.mensaje ??
        error?.message ??
        'No se pudo guardar la solicitud';
      toast.current?.show({
        severity: 'error',
        summary: 'Error',
        detail: message,
        life: 4000
      });
    }
  };

  return (
    <div className="p-fluid">
      <Toast ref={toast} />
      <form onSubmit={handleSubmit(onSubmit)} >
        <div className="formgrid grid">
          <div className="field col-6 md:col-4">
            <label>RUC/CI</label>
            <Controller name="ruc" control={control} rules={{ required: true }} render={({ field }) => (
              <InputText {...field}
                maxLength={9}
                readOnly={true}
                className={errors.ruc ? 'p-invalid' : ''}
                placeholder="RUC/CI" />
            )} />
            {errors.ruc && <small className="p-error">RUC es requerido</small>}
          </div>

          <div className="field col-4 md:col-1">
            <label>DIV</label>
            <Controller name="div" control={control} render={({ field }) => (
              <InputText {...field}
                readOnly={true}
                maxLength={1}
                placeholder="DIV" />
            )} />
          </div>

          <div className="field col-8">
            <label>Nombre o Razón Social</label>
            <Controller name="nombreCompleto" control={control} rules={{ required: true }} render={({ field }) => (
              <InputText {...field}
                readOnly={true}
                maxLength={800}
                className={errors.nombreCompleto ? 'p-invalid' : ''} placeholder="Nombre completo" />
            )} />
            {errors.nombreCompleto && <small className="p-error">Nombre es requerido</small>}
          </div>

          <div className="field col-8">
            <label>Nombre Fantasia</label>
            <Controller name="nombreFantasia" control={control} render={({ field }) => (
              <InputText {...field}
                readOnly={true}
                maxLength={800}
                className={errors.nombreFantasia ? 'p-invalid' : ''} placeholder="Nombre Fantasia" />
            )} />
          </div>

          <div className="field col-8">
            <label>Motivo Rechazo</label>
            <Controller name="motivoRechazo" control={control} rules={{ required: true }} render={({ field }) => (
              <InputTextarea {...field} rows={3}
                className={errors.motivoRechazo ? 'p-invalid' : ''} />
            )} />
            {errors.motivoRechazo && <small className="p-error">Campo requerido</small>}
          </div>
        </div>

        <div className="flex justify-content-center gap-2 mt-3">
          <Button
            label="Rechazar"
            icon="pi pi-save"
            type="submit"
            className="p-button-sm"
            style={{ width: '120px' }}
          />
          <Button
            label="Cancelar"
            icon="pi pi-times"
            severity="secondary"
            type="button"
            onClick={() => onSuccess()}
            className="p-button-sm"
            style={{ width: '120px' }}
          />
        </div>

      </form>
    </div>
  );
};

export default SolicitudFormRechazoComponent;