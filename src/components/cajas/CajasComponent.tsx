import React, { useEffect, useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';

import CajasService from '../../services/CajasService';
import { Cajas } from './ICajas';
import CajasEditComponent from './CajasEditComponent';

const CajasComponent = () => {
  const [cajas, setCajas] = useState<Cajas[]>([]);
  const [loading, setLoading] = useState(false);

  const [filtroDescripcion, setFiltroDescripcion] = useState('');
  const [cajaSeleccionada, setCajaSeleccionada] = useState<Cajas | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [soloLectura, setSoloLectura] = useState(false);

  /* ===============================
     CARGAR CAJAS
  ================================ */
  const cargarCajas = async () => {
    setLoading(true);
    try {
      const data = await CajasService.listarCajas();
      setCajas(data);
    } catch (err) {
      console.error('Error al cargar cajas', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarCajas();
  }, []);

  /* ===============================
     FILTRO LOCAL (frontend)
  ================================ */
  const cajasFiltradas = cajas.filter(c =>
    c.descripcion.toLowerCase().includes(filtroDescripcion.toLowerCase())
  );

  return (
    <div className="p-4">
      <div className="card">
        <h2 className="mb-4">Listado de Cajas</h2>

        {/* FILTRO SIMPLE */}
        <div className="grid formgrid mb-3">
          <div className="field col-12 md:col-6 lg:col-4">
            <label>Buscar por descripción</label>
            <InputText
              value={filtroDescripcion}
              onChange={(e) => setFiltroDescripcion(e.target.value)}
              placeholder="Descripción de la caja"
              className="w-full"
            />
          </div>

          <div className="field col-12 md:col-6 lg:col-2 flex align-items-end">
            <Button
              label="Nueva Caja"
              icon="pi pi-plus"
              className="p-button-success"
              onClick={() => {
                setCajaSeleccionada(null);
                setSoloLectura(false);
                setShowModal(true);
              }}
            />
          </div>
        </div>

        {/* TABLA */}
        <DataTable
          value={cajasFiltradas}
          loading={loading}
          paginator
          rows={10}
          className="p-datatable-striped"
          tableStyle={{ minWidth: '50rem' }}
        >
          <Column field="id" header="ID" sortable />
          <Column field="codigo" header="Código" sortable />
          <Column field="descripcion" header="Descripción" sortable />
          <Column
            field="active"
            header="Activo"
            body={(row) => (row.active ? 'Sí' : 'No')}
          />
          <Column
            header="Acciones"
            body={(row: Cajas) => (
              <div className="flex gap-2">
                <Button
                  icon="pi pi-eye"
                  className="p-button-secondary"
                  tooltip="Ver"
                  onClick={() => {
                    setCajaSeleccionada(row);
                    setSoloLectura(true);
                    setShowModal(true);
                  }}
                />

                <Button
                  icon="pi pi-pencil"
                  className="p-button-warning"
                  tooltip="Editar"
                  onClick={() => {
                    setCajaSeleccionada(row);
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
        header={soloLectura ? 'Detalle de Caja' : cajaSeleccionada ? 'Editar Caja' : 'Nueva Caja'}
        visible={showModal}
        onHide={() => setShowModal(false)}
        style={{ width: '40vw' }}
        breakpoints={{ '800px': '90vw', '640px': '100vw' }}
      >
        <CajasEditComponent
          caja={cajaSeleccionada}
          soloLectura={soloLectura}
          onSuccess={() => {
            setShowModal(false);
            cargarCajas();
          }}
        />
      </Dialog>
    </div>
  );
};

export default CajasComponent;
