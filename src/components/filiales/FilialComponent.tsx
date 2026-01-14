import React, { useEffect, useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';

import FilialService from '../../services/FilialService';
import { Filial } from './IFilial';
import FilialEditComponent from './FilialEditComponent';

const FilialComponent = () => {
  const [filiales, setFiliales] = useState<Filial[]>([]);
  const [loading, setLoading] = useState(false);

  const [filtroDescripcion, setFiltroDescripcion] = useState('');
  const [filialSeleccionada, setFilialSeleccionada] = useState<Filial | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [soloLectura, setSoloLectura] = useState(false);

  /* ===============================
     CARGAR FILIALES
  ================================ */
  const cargarFiliales = async () => {
    setLoading(true);
    try {
      const data = await FilialService.listarFilial();
      setFiliales(data);
    } catch (err) {
      console.error('Error al cargar filiales', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarFiliales();
  }, []);

  /* ===============================
     FILTRO LOCAL
  ================================ */
  const filialesFiltradas = filiales.filter(f =>
    (f.descripcion ?? '').toLowerCase().includes(filtroDescripcion.toLowerCase())
  );

  /* ===============================
     CERRAR MODAL
  ================================ */
  const cerrarModal = () => {
    setShowModal(false);
    setFilialSeleccionada(null);
    setSoloLectura(false);
  };

  return (
    <div className="p-4">
      <div className="card">
        <h2 className="mb-4">Listado de Filiales</h2>

        {/* FILTRO */}
        <div className="grid formgrid mb-3">
          <div className="field col-12 md:col-6 lg:col-4">
            <label>Buscar por descripción</label>
            <InputText
              value={filtroDescripcion}
              onChange={(e) => setFiltroDescripcion(e.target.value)}
              placeholder="Descripción de la filial"
              className="w-full"
            />
          </div>

          <div className="field col-12 md:col-6 lg:col-2 flex align-items-end">
            <Button
              label="Nueva Filial"
              icon="pi pi-plus"
              className="p-button-success"
              onClick={() => {
                setFilialSeleccionada(null);
                setSoloLectura(false);
                setShowModal(true);
              }}
            />
          </div>
        </div>

        {/* TABLA */}
        <DataTable
          value={filialesFiltradas}
          loading={loading}
          paginator
          rows={10}
          className="p-datatable-striped"
          tableStyle={{ minWidth: '50rem' }}
          emptyMessage="No se encontraron filiales"
        >
          <Column field="id" header="ID" sortable />
          <Column field="codigo" header="Código" sortable />
          <Column field="descripcion" header="Descripción" sortable />
          <Column
            header="Activo"
            body={(row: Filial) => (row.active ? 'Sí' : 'No')}
          />
          <Column
            header="Acciones"
            body={(row: Filial) => (
              <div className="flex gap-2">
                <Button
                  icon="pi pi-eye"
                  className="p-button-secondary"
                  tooltip="Ver"
                  onClick={() => {
                    setFilialSeleccionada(row);
                    setSoloLectura(true);
                    setShowModal(true);
                  }}
                />

                <Button
                  icon="pi pi-pencil"
                  className="p-button-warning"
                  tooltip="Editar"
                  onClick={() => {
                    setFilialSeleccionada(row);
                    setSoloLectura(false);
                    setShowModal(true);
                  }}
                />
              </div>
            )}
          />
        </DataTable>
      </div>

      {/* MODAL CREAR / EDITAR */}
      <Dialog
        header={
          soloLectura
            ? 'Detalle de Filial'
            : filialSeleccionada
            ? 'Editar Filial'
            : 'Nueva Filial'
        }
        visible={showModal}
        modal
        onHide={cerrarModal}
        style={{ width: '40vw' }}
        breakpoints={{ '800px': '90vw', '640px': '100vw' }}
      >
        <FilialEditComponent
          filial={filialSeleccionada}
          soloLectura={soloLectura}
          onSuccess={() => {
            cerrarModal();
            cargarFiliales();
          }}
        />
      </Dialog>
    </div>
  );
};

export default FilialComponent;
