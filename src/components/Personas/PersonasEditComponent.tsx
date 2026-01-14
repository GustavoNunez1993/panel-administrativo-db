import React, { useEffect, useState } from 'react';
import { InputText } from 'primereact/inputtext';
import { Checkbox } from 'primereact/checkbox';
import { Button } from 'primereact/button';
import { Controller, useForm } from 'react-hook-form';
import { Toast } from 'primereact/toast';
import { useRef } from 'react';
import { Persona } from './Interfaces/IPersonas';
import PersonaService from '../../services/PersonasService';

interface PersonasFormProps {
  onSuccess: () => void;
  personas?: Persona | null;
  esEdicion?: boolean
}

const PersonasEditComponent: React.FC<PersonasFormProps> = ({ onSuccess, personas, esEdicion }) => {
  const toast = useRef<Toast>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    defaultValues: {
      id: '',
      ruc: '',
      div: '',
      celular: '',
      nombreCompleto: '',
      nombreFantasia: '',
      esFacturador: false,
      categoria: '',
      estado: '',
      direccionParticular: '',
      correoElectronico: '',
    },
  });

  useEffect(() => {
    if (personas) {
      reset({
        id: String(personas.id ?? ''),
        ruc: personas.ruc ?? '',
        div: personas.div ?? '',
        celular: personas.celular ?? '',
        nombreCompleto: personas.nombreCompleto ?? '',
        nombreFantasia: personas.nombreFantasia ?? '',
        esFacturador: personas.esFacturador ?? false,
        categoria: personas.categoria ?? '',
        estado: personas.estado ?? '',
        correoElectronico: personas.correoElectronico ?? '',
        direccionParticular: personas.direccionParticular ?? ''
      });
    }
  }, [personas, reset]);


  const onSubmit = async (data: any) => {
    try {
      if (personas?.id) {
        const response = await PersonaService.updatePersonas(data);
        toast.current?.show({
          severity: 'success',
          summary: 'Éxito',
          detail: response.mensaje || 'personas aprobada correctamente',
          life: 4000
        });
      }
      reset();
      onSuccess();
    } catch (error: any) {
      const message =
        error?.response?.data?.mensaje ??
        error?.message ??
        'No se pudo guardar la persona';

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

          <div className="field col-12 md:col-3">
            <label>Ceular</label>
            <Controller name="celular" control={control} render={({ field }) => (
              <InputText {...field}
                maxLength={15}
                readOnly={!esEdicion}
                className={''} placeholder="09xxxxxxxx" />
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
                maxLength={800}
                readOnly={!esEdicion}
                className={errors.nombreFantasia ? 'p-invalid' : ''} 
                placeholder="Nombre Fantasia" />
            )} />
          </div>

          <div className="field col-8">
            <label>Direccion Particular</label>
            <Controller name="direccionParticular" control={control} rules={{ required: true }} render={({ field }) => (
              <InputText {...field}
                placeholder='Avda.Paraguay'
                readOnly={!esEdicion}
                className={errors.direccionParticular ? 'p-invalid' : ''} />
            )} />
          </div>

          <div className="field col-8">
            <label>Correo Electrónico</label>
            <Controller
              name="correoElectronico"
              control={control}
              rules={{
                required: 'El correo electrónico es obligatorio',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Formato de correo inválido',
                },
              }}
              render={({ field }) => (
                <InputText
                  {...field}
                  type="email"
                  readOnly={!esEdicion}
                  className={errors.correoElectronico ? 'p-invalid' : ''}
                  placeholder="tucorreo@mail.com"
                />
              )}
            />
            {errors.correoElectronico && (
              <small className="p-error">
                {errors.correoElectronico.message}
              </small>
            )}
          </div>

          <div className="field col-5">
            <Controller name="esFacturador" control={control} render={({ field }) => (
              <div className="flex align-items-center">
                <Checkbox inputId="facturador" 
                disabled={!esEdicion}
                onChange={e => field.onChange(e.checked)} checked={field.value} />
                <label htmlFor="facturador" className="ml-2">Es Facturador?</label>
              </div>
            )} />
          </div>
        </div>

        <div className="flex justify-content-center gap-2 mt-3">
          <Button
            label="Aceptar"
            icon="pi pi-save"
            type="submit"
            className="p-button-sm"
            style={{ width: '120px' }}
            disabled={!esEdicion}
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

export default PersonasEditComponent;