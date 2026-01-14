import React, { useEffect, useState } from 'react';
import { DataTable, DataTablePageEvent, DataTableSortEvent } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { InputText } from 'primereact/inputtext';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';
import PersonasService from '../../services/PersonasService';
import { SortOrder } from 'primereact/api';
import { Persona } from './Interfaces/IPersonas';
import { Dialog } from 'primereact/dialog';
import PersonasEditComponent from './PersonasEditComponent';


const PersonasComponent = () => {
  const [personas, setPersonas] = useState([]);
  const [descripcionFilter, setDescripcionFilter] = useState('');
  const [estadoFilter, setEstadoFilter] = useState('');
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);
  const [totalRecords, setTotalRecords] = useState(0);
  const [sortField, setSortField] = useState('id');
  const [sortOrder, setSortOrder] = useState<SortOrder>(1);
  const [loading, setLoading] = useState(false);
  const [personaSeleccionada, setPersonaSeleccionada] = useState<Persona | null>(null);
  const [showModalCrearEditar, setShowModalCrearEditar] = useState(false);
  const [soloLectura, setSoloLectura] = useState(false);


  const cargarPersonas = async () => {
    setLoading(true);
    try {
      const response = await PersonasService.filterPersonas({
        page,
        size,
        order: sortField || 'id',
        asc: sortOrder === 1,
        parametro: descripcionFilter,
        estado: estadoFilter,
      });
      setPersonas(response.content);
      setTotalRecords(response.totalElements);
    } catch (err) {
      console.error('Error al cargar personas', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarPersonas();
  }, [page, size, sortField, sortOrder]);

  const onSort = (e: DataTableSortEvent) => {
    setSortField(e.sortField ?? 'id');
    setSortOrder(e.sortOrder ?? 1);
  };


  const onPageChange = (e: DataTablePageEvent) => {
    setPage(e.page ?? 0);
    setSize(e.rows ?? 10);
  };

  const limpiarFiltros = () => {
    setDescripcionFilter('');
    setEstadoFilter('');
    setPage(0);
    cargarPersonas();
  };

  const filtrar = () => {
    setPage(0);
    cargarPersonas();
  };

  const estadoOptions = [
    { label: 'Todos', value: ['ACTIVO', 'CANCELADO', 'SUSPENSION TEMPORAL'] },
    { label: 'ACTIVO', value: ['ACTIVO'] },
    { label: 'CANCELADO', value: ['CANCELADO'] },
    { label: 'SUSPENSION TEMPORAL', value: ['SUSPENSION TEMPORAL'] },
  ];
  

  return (
    <div className="p-4">
      <div className="card">
        <h2 className="mb-4">Listado de Personas</h2>

        <div className="grid formgrid mb-4">
          <div className="field col-10 md:col-6 lg:col-4">
            <label>Filtro por Nombre o Cédula</label>
            <InputText
              value={descripcionFilter}
              onChange={(e) => setDescripcionFilter(e.target.value)}
              placeholder="Nombre, Razón Social o Cédula"
              className="w-full"
            />
          </div>
          <div className="field col-12 md:col-4 lg:col-3">
            <label>Estado</label>
            <Dropdown
              value={estadoFilter}
              options={estadoOptions}
              onChange={(e) => setEstadoFilter(e.value)}
              placeholder="Seleccione Estado"
              className="w-full"
            />
          </div>
          <div className="field col-12 md:col-4 lg:col-2 flex align-items-end">
            <Button label="Filtrar" icon="pi pi-search" className="mr-2" onClick={filtrar} />
            <Button label="Limpiar" icon="pi pi-times" severity="secondary" onClick={limpiarFiltros} />
          </div>
        </div>

        <DataTable
          value={personas}
          lazy
          paginator
          rows={size}
          totalRecords={totalRecords}
          loading={loading}
          first={page * size}
          onPage={onPageChange}
          onSort={onSort}
          sortField={sortField}
          sortOrder={sortOrder}
          className="p-datatable-striped"
          tableStyle={{ minWidth: '70rem' }}
        >
          <Column field="id" header="ID" sortable />
          {/* Columna concatenada */}
          <Column
            header="RUC"
            body={(row) => `${row.ruc}-${row.div}`}
            sortable
          />
          <Column field="nombreCompleto" header="Nombre/Razón Social" sortable />
          <Column field="nombreFantasia" header="Nombre Fantasia" sortable />
          <Column field="esFacturador" header="Facturador?" body={(row) => (row.esFacturador ? 'Sí' : 'No')} />
          <Column field="estado" header="Estado" sortable />
          <Column
            header="Acciones"
            body={(row) => (
              <div className="flex gap-2">
                <>
                  <Button
                    icon="pi pi-align-justify"
                    className="p-button-secondary"
                    title="Ver Datos"
                    onClick={() => {
                      setPersonaSeleccionada(row);
                      setSoloLectura(true);
                      setShowModalCrearEditar(true);
                    }}
                  />

                  <Button
                    icon="pi pi-pencil"
                    className="p-button-warning"
                    tooltip="Editar Opciones"
                    onClick={() => {
                      setPersonaSeleccionada(row);
                      setSoloLectura(false);
                      setShowModalCrearEditar(true);
                    }}
                  />
                </>
              </div>
            )}
          />
        </DataTable>
      </div>

      {/* Modal Crear/Editar */}
      <Dialog
        header={soloLectura ? 'Detalle de Persona' : 'Editar Persona'}
        visible={showModalCrearEditar}
        onHide={() => setShowModalCrearEditar(false)}
        style={{ width: '50vw' }}
        breakpoints={{ '800px': '90vw', '640px': '100vw' }}
      >
        <PersonasEditComponent
          onSuccess={() => {
            setShowModalCrearEditar(false);
            cargarPersonas();
          }}
          personas={personaSeleccionada}
          esEdicion={!soloLectura}
        />
      </Dialog>
    </div>
  );

};

export default PersonasComponent;