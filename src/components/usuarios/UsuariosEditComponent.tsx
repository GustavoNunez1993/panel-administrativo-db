import React, { useEffect, useState } from 'react';
import { InputText } from 'primereact/inputtext';
import { Dropdown } from 'primereact/dropdown';
import { MultiSelect } from 'primereact/multiselect';
import { Button } from 'primereact/button';

import UsuariosService from '../../services/UsuariosService';
import CajasService from '../../services/CajasService';
import FilialesService from '../../services/FilialService';

import { Usuario } from './IUsuario';
import { Cajas } from '../cajas/ICajas';
import { Filial } from '../filiales/IFilial';

interface Props {
  usuario: Usuario | null;
  soloLectura: boolean;
  onSuccess: () => void;
}

const UsuariosEditComponent = ({ usuario, soloLectura, onSuccess }: Props) => {
  const [form, setForm] = useState<any>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    role: 'USER',
    cajas: [],
    filiales: [],
  });

  const [cajas, setCajas] = useState<Cajas[]>([]);
  const [filiales, setFiliales] = useState<Filial[]>([]);

  /* ===============================
     CARGA FORM AL SELECCIONAR USUARIO
  ================================ */
  useEffect(() => {
    if (usuario) {
      setForm({
        firstName: usuario.firstName,
        lastName: usuario.lastName,
        email: usuario.email,
        password: '',
        role: usuario.role,
        cajas: usuario.cajas ?? [],
        filiales: usuario.filiales ?? [],
      });
    } else {
      // Reset form al crear nuevo
      setForm({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        role: 'USER',
        cajas: [],
        filiales: [],
      });
    }
  }, [usuario]);

  /* ===============================
     CARGA CAJAS Y FILIALES
  ================================ */
  useEffect(() => {
    CajasService.listarCajas().then(setCajas);
    FilialesService.listarFilial().then(setFiliales);
  }, []);

  /* ===============================
     SINCRONIZA CAJAS CUANDO LLEGAN
  ================================ */
  useEffect(() => {
    if (usuario && cajas.length > 0) {
      setForm((prev: any) => ({
        ...prev,
        cajas: usuario.cajas ?? [],
      }));
    }
  }, [cajas]);

  /* ===============================
     SINCRONIZA FILIALES CUANDO LLEGAN
  ================================ */
  useEffect(() => {
    if (usuario && filiales.length > 0) {
      setForm((prev: any) => ({
        ...prev,
        filiales: usuario.filiales ?? [],
      }));
    }
  }, [filiales]);

  /* ===============================
     GUARDAR
  ================================ */
  const guardar = async () => {
    if (usuario?.id) {
      await UsuariosService.actualizarUsuario(usuario.id, form);
    } else {
      await UsuariosService.crearUsuario(form);
    }
    onSuccess();
  };

  return (
    <div className="p-fluid">

      {/* NOMBRE */}
      <div className="field mb-3">
        <label>Nombre</label>
        <InputText
          value={form.firstName}
          onChange={(e) => setForm({ ...form, firstName: e.target.value })}
          disabled={soloLectura}
        />
      </div>

      {/* APELLIDO */}
      <div className="field mb-3">
        <label>Apellido</label>
        <InputText
          value={form.lastName}
          onChange={(e) => setForm({ ...form, lastName: e.target.value })}
          disabled={soloLectura}
        />
      </div>

      {/* EMAIL */}
      <div className="field mb-3">
        <label>Email</label>
        <InputText
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          disabled={soloLectura}
        />
      </div>

      {/* PASSWORD SOLO AL CREAR */}
      {!usuario && (
        <div className="field mb-3">
          <label>Password</label>
          <InputText
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </div>
      )}

      {/* ROL */}
      <div className="field mb-3">
        <label>Rol</label>
        <Dropdown
          value={form.role}
          options={[
            { label: 'Usuario', value: 'USER' },
            { label: 'Administrador', value: 'ADMIN' },
            { label: 'Cliente', value: 'CLIENTE' },
          ]}
          onChange={(e) => setForm({ ...form, role: e.value })}
          disabled={soloLectura}
          placeholder="Seleccione rol"
        />
      </div>

      {/* CAJAS */}
      <div className="field mb-3">
        <label>Cajas</label>
        <MultiSelect
          value={form.cajas}
          options={cajas}
          optionLabel="descripcion"
          optionValue="id"
          onChange={(e) => setForm({ ...form, cajas: e.value })}
          placeholder="Seleccione cajas"
          display="chip"
          disabled={soloLectura}
        />
      </div>

      {/* FILIALES */}
      <div className="field mb-4">
        <label>Filiales</label>
        <MultiSelect
          value={form.filiales}
          options={filiales}
          optionLabel="descripcion"
          optionValue="id"
          onChange={(e) => setForm({ ...form, filiales: e.value })}
          placeholder="Seleccione filiales"
          display="chip"
          disabled={soloLectura}
        />
      </div>

      {/* BOTÓN GUARDAR */}
      {!soloLectura && (
        <Button
          label="Guardar"
          icon="pi pi-save"
          className="p-button-success w-full"
          onClick={guardar}
        />
      )}
    </div>
  );
};

export default UsuariosEditComponent;
