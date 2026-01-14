import React, { useEffect, useState } from 'react';
import { DataTable, DataTablePageEvent } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';

import UsuariosService from '../../services/UsuariosService';
import { Usuario } from './IUsuario';
import UsuariosEditComponent from './UsuariosEditComponent';

const UsuariosComponent = () => {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [totalRecords, setTotalRecords] = useState(0);
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(0);
  const [rows, setRows] = useState(10);
  const [parametro, setParametro] = useState('');

  const [usuarioSel, setUsuarioSel] = useState<Usuario | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [soloLectura, setSoloLectura] = useState(false);

  const cargar = async () => {
    setLoading(true);
    try {
      const res = await UsuariosService.filterUsuarios({
        page,
        size: rows,
        order: 'id',
        asc: true,
        parametro,
      });

      setUsuarios(res.content);
      setTotalRecords(res.totalElements);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargar();
  }, [page, rows, parametro]);

  return (
    <div className="p-4 card">
      <h2>Usuarios</h2>

      {/* FILTRO */}
      <div className="flex gap-2 mb-3">
        <InputText
          value={parametro}
          onChange={(e) => setParametro(e.target.value)}
          placeholder="Buscar usuario..."
        />

        <Button
          label="Nuevo Usuario"
          icon="pi pi-plus"
          className="p-button-success"
          onClick={() => {
            setUsuarioSel(null);
            setSoloLectura(false);
            setShowModal(true);
          }}
        />
      </div>

      <DataTable
        value={usuarios}
        lazy
        paginator
        rows={rows}
        totalRecords={totalRecords}
        first={page * rows}
        loading={loading}
        onPage={(e: DataTablePageEvent) => {
          setPage(e.page ?? 0);
          setRows(e.rows ?? 10);
        }}
      >
        <Column field="id" header="ID" />
        <Column field="firstName" header="Nombre" />
        <Column field="lastName" header="Apellido" />
        <Column field="email" header="Email" />
        <Column field="role" header="Rol" />
        <Column
          field="active"
          header="Activo"
          body={(u) => (u.active ? 'Sí' : 'No')}
        />
        <Column
          header="Acciones"
          body={(row: Usuario) => (
            <>
              <Button
                icon="pi pi-eye"
                className="p-button-text"
                onClick={() => {
                  setUsuarioSel(row);
                  setSoloLectura(true);
                  setShowModal(true);
                }}
              />
              <Button
                icon="pi pi-pencil"
                className="p-button-text p-button-warning"
                onClick={() => {
                  setUsuarioSel(row);
                  setSoloLectura(false);
                  setShowModal(true);
                }}
              />
            </>
          )}
        />
      </DataTable>

      <Dialog
        visible={showModal}
        header={
          soloLectura
            ? 'Detalle Usuario'
            : usuarioSel
            ? 'Editar Usuario'
            : 'Nuevo Usuario'
        }
        onHide={() => setShowModal(false)}
        style={{ width: '50vw' }}
      >
        <UsuariosEditComponent
          usuario={usuarioSel}
          soloLectura={soloLectura}
          onSuccess={() => {
            setShowModal(false);
            cargar();
          }}
        />
      </Dialog>
    </div>
  );
};

export default UsuariosComponent;
