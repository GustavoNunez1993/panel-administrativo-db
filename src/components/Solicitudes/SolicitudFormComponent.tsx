import React, { useEffect, useState } from "react";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import { Dropdown } from "primereact/dropdown";
import { Checkbox } from "primereact/checkbox";
import { Button } from "primereact/button";
import { Controller, useForm } from "react-hook-form";
import { Toast } from "primereact/toast";
import { useRef } from "react";
import SolicitudesService from "../../services/SolicitudesService";
import {
  LugarEmisionSolicitudEnum,
  MotivoUsoSolicitudEnum,
} from "./EstadosSolicitudesEnum";
import { Solicitud } from "./interfaces/ISolicitud";

interface SolicitudFormProps {
  onSuccess: () => void;
  solicitud?: Solicitud | null;
}

const SolicitudFormComponent: React.FC<SolicitudFormProps> = ({
  onSuccess,
  solicitud,
}) => {
  const toast = useRef<Toast>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      ruc: "",
      div: "",
      nombreCompleto: "",
      direccionParticular: "",
      correoElectronico: "",
      esFacturador: false,
      motivoUsoSolicitud: "",
      espectativaUsoApi: "",
      experienciaPrevia: "",
      nombreFantasia: "",
      celular: "",
      lugarEmisionSolicitud: LugarEmisionSolicitudEnum.PORTAL_SOPORTE,
      limitarPeticiones: false,
      cantidadPeticiones: "",
    },
  });

  useEffect(() => {
    if (solicitud) {
      reset({
        ...solicitud,
        lugarEmisionSolicitud: Object.values(
          LugarEmisionSolicitudEnum
        ).includes(solicitud.lugarEmisionSolicitud as LugarEmisionSolicitudEnum)
          ? (solicitud.lugarEmisionSolicitud as LugarEmisionSolicitudEnum)
          : LugarEmisionSolicitudEnum.PORTAL_SOPORTE,
      });
    }
  }, [solicitud, reset]);

  const onSubmit = async (data: any) => {
    try {
      if (solicitud?.id) {
        const response = await SolicitudesService.update(solicitud.id, data);
        toast.current?.show({
          severity: "success",
          summary: "Éxito",
          detail: response.mensaje || "Solicitud actualizada correctamente",
          life: 4000,
        });
      } else {
        const response = await SolicitudesService.create(data);
        toast.current?.show({
          severity: "success",
          summary: "Éxito",
          detail: response.mensaje || "Solicitud guardada correctamente",
          life: 4000,
        });
      }

      reset();
      onSuccess();
    } catch (error: any) {
      const message =
        error?.response?.data?.mensaje ??
        error?.message ??
        "No se pudo guardar la solicitud";

      toast.current?.show({
        severity: "error",
        summary: "Error",
        detail: message,
        life: 4000,
      });
    }
  };

  return (
    <div className="p-fluid">
      <Toast ref={toast} />
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="formgrid grid">
          <div className="field col-6 md:col-4">
            <label>RUC/CI</label>
            <Controller
              name="ruc"
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <InputText
                  {...field}
                  maxLength={9}
                  className={errors.ruc ? "p-invalid" : ""}
                  placeholder="RUC/CI"
                />
              )}
            />
            {errors.ruc && <small className="p-error">RUC es requerido</small>}
          </div>

          <div className="field col-4 md:col-1">
            <label>DIV</label>
            <Controller
              name="div"
              control={control}
              render={({ field }) => (
                <InputText {...field} maxLength={1} placeholder="DIV" />
              )}
            />
          </div>
          <div className="field col-8">
            <label>Nombre o Razón Social</label>
            <Controller
              name="nombreCompleto"
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <InputText
                  {...field}
                  maxLength={800}
                  className={errors.nombreCompleto ? "p-invalid" : ""}
                  placeholder="Nombre completo"
                />
              )}
            />
            {errors.nombreCompleto && (
              <small className="p-error">Nombre es requerido</small>
            )}
          </div>

          <div className="field col-8">
            <label>Nombre Fantasia</label>
            <Controller
              name="nombreFantasia"
              control={control}
              render={({ field }) => (
                <InputText
                  {...field}
                  maxLength={800}
                  className={errors.nombreFantasia ? "p-invalid" : ""}
                  placeholder="Nombre Fantasia"
                />
              )}
            />
          </div>

          <div className="field col-8">
            <label>Dirección Particular</label>
            <Controller
              name="direccionParticular"
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <InputText
                  {...field}
                  maxLength={250}
                  className={errors.direccionParticular ? "p-invalid" : ""}
                  placeholder="Dirección"
                />
              )}
            />
            {errors.direccionParticular && (
              <small className="p-error">Dirección es requerida</small>
            )}
          </div>

          <div className="field col-12 md:col-5">
            <label>Email</label>
            <Controller
              name="correoElectronico"
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <InputText
                  {...field}
                  maxLength={80}
                  className={errors.correoElectronico ? "p-invalid" : ""}
                  placeholder="correo@ejemplo.com"
                />
              )}
            />
            {errors.correoElectronico && (
              <small className="p-error">Correo es requerido</small>
            )}
          </div>

          <div className="field col-12 md:col-3">
            <label>Ceular</label>
            <Controller
              name="celular"
              control={control}
              render={({ field }) => (
                <InputText
                  {...field}
                  maxLength={15}
                  className={""}
                  placeholder="09xxxxxxxx"
                />
              )}
            />
          </div>

          <div className="field col-12 md:col-5">
            <label>Motivo de Uso</label>
            <Controller
              name="motivoUsoSolicitud"
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <Dropdown
                  {...field}
                  options={Object.values(MotivoUsoSolicitudEnum).map(
                    (value) => ({ label: value, value })
                  )}
                  placeholder="Seleccione"
                  className={errors.motivoUsoSolicitud ? "p-invalid" : ""}
                />
              )}
            />
            {errors.motivoUsoSolicitud && (
              <small className="p-error">Motivo es requerido</small>
            )}
          </div>

          <div className="field col-8">
            <label>Expectativa de Uso de API</label>
            <Controller
              name="espectativaUsoApi"
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <InputTextarea
                  {...field}
                  rows={3}
                  className={errors.espectativaUsoApi ? "p-invalid" : ""}
                />
              )}
            />
            {errors.espectativaUsoApi && (
              <small className="p-error">Campo requerido</small>
            )}
          </div>

          <div className="field col-8">
            <label>Experiencia Previa</label>
            <Controller
              name="experienciaPrevia"
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <InputTextarea
                  {...field}
                  rows={3}
                  className={errors.experienciaPrevia ? "p-invalid" : ""}
                />
              )}
            />
            {errors.experienciaPrevia && (
              <small className="p-error">Campo requerido</small>
            )}
          </div>

          <div className="field col-12 md:col-3">
            <label>Cantidad Peticiones</label>
            <Controller
              name="cantidadPeticiones"
              control={control}
              render={({ field }) => (
                <InputText
                  {...field}
                  maxLength={15}
                  className={""}
                  placeholder="100"
                />
              )}
            />
          </div>

          <div className="field col-5">
            <Controller
              name="limitarPeticiones"
              control={control}
              render={({ field }) => (
                <div className="flex align-items-center">
                  <Checkbox
                    inputId="limitarPeticiones"
                    onChange={(e) => field.onChange(e.checked)}
                    checked={field.value}
                  />
                  <label htmlFor="limitarPeticiones" className="ml-2">
                    Limitar Peticiones?
                  </label>
                </div>
              )}
            />
          </div>

          <div className="field col-5">
            <Controller
              name="esFacturador"
              control={control}
              render={({ field }) => (
                <div className="flex align-items-center">
                  <Checkbox
                    inputId="facturador"
                    onChange={(e) => field.onChange(e.checked)}
                    checked={field.value}
                  />
                  <label htmlFor="facturador" className="ml-2">
                    Es Facturador?
                  </label>
                </div>
              )}
            />
          </div>
        </div>

        <div className="flex justify-content-center gap-2 mt-3">
          <Button
            label="Guardar"
            icon="pi pi-save"
            type="submit"
            className="p-button-sm"
            style={{ width: "120px" }}
          />
          <Button
            label="Cancelar"
            icon="pi pi-times"
            severity="secondary"
            type="button"
            onClick={() => onSuccess()}
            className="p-button-sm"
            style={{ width: "120px" }}
          />
        </div>
      </form>
    </div>
  );
};

export default SolicitudFormComponent;
