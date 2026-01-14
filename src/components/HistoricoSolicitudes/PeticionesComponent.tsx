import React, { useEffect, useState } from 'react';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { Column } from 'primereact/column';
import { DataTable, DataTablePageEvent, DataTableSortEvent } from 'primereact/datatable';
import { Dialog } from 'primereact/dialog';
import { SortOrder } from 'primereact/api';
import { Calendar } from 'primereact/calendar';
import SolicitudesHistoricoService from '../../services/SolicitudesHistoricoService';
import { SolicitudHistorico } from '../Solicitudes/interfaces/ISolicitudHistorico';
import HistoricoSolicitudesDetailsComponent from './HistoricoSolicitudesDetailsComponent';

const PeticionesComponent = () => {
  const [solicitudes, setSolicitudes] = useState<SolicitudHistorico[]>([]);
  const [solicitudSeleccionada, setSolicitudSeleccionada] = useState<SolicitudHistorico | null>(null);
  const [descripcionFilter, setDescripcionFilter] = useState('');
  const [loading, setLoading] = useState(false);
  const [totalRecords, setTotalRecords] = useState(0);
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);
  const [sortField, setSortField] = useState('id_usuario');
  const [sortOrder, setSortOrder] = useState<SortOrder>(1);

  const [showModalCrearEditar, setShowModalCrearEditar] = useState(false);

  const now = new Date();
  const primerDiaMes = new Date(now.getFullYear(), now.getMonth(), 1);
  const ultimoDiaMes = new Date(now.getFullYear(), now.getMonth() + 1, 0);

  const [fechaDesde, setFechaDesde] = useState<Date | null>(primerDiaMes);
  const [fechaHasta, setFechaHasta] = useState<Date | null>(ultimoDiaMes);
  const [initialLoad, setInitialLoad] = useState(true);



  const cargarSolicitudes = async (filtro?: string) => {
    setLoading(true);
    try {
      const response = await SolicitudesHistoricoService.filter({
        page,
        size,
        order: sortField,
        asc: sortOrder === 1,
        fechaDesde: fechaDesde ? fechaDesde.toISOString().split('T')[0] : null,
        fechaHasta: fechaHasta ? fechaHasta.toISOString().split('T')[0] : null,
        parametro: descripcionFilter ? descripcionFilter : ''
      });
      setSolicitudes(response.content);
      setTotalRecords(response.totalElements);
    } catch (err) {
      console.error('Error al cargar el historico de solicitudes', err);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    if (initialLoad) {
      cargarSolicitudes();
      setInitialLoad(false);
    }
  }, [page, size, sortField, sortOrder, initialLoad]);

  const onPageChange = (e: DataTablePageEvent) => {
    setPage(e.page ?? 0);
    setSize(e.rows ?? 10);
  };

  const onSort = (e: DataTableSortEvent) => {
    setSortField(e.sortField ?? 'id_usuario');
    setSortOrder(e.sortOrder ?? 1);
  };

  const limpiarFiltro = () => {
    setDescripcionFilter('');
    setPage(0);
    cargarSolicitudes('');
  };

  return (
    <div className="p-4">
      <div className="card">
        <h2 className="mb-3">Listado de Peticiones Realizadas</h2>

        <div className="flex flex-column md:flex-row gap-2 mb-3 align-items-end">
          <div className="flex-1">
            <label className="block mb-1 font-semibold">Filtrar por Nombre o Cédula</label>
            <InputText
              className="w-full"
              value={descripcionFilter}
              onChange={(e) => setDescripcionFilter(e.target.value)}
              placeholder="Nombre o Cédula"
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold">Fecha Desde</label>
            <Calendar
              value={fechaDesde}
              onChange={(e) => {
                if (e.value instanceof Date || e.value === null) {
                  setFechaDesde(e.value);
                }
              }}
              dateFormat="yy-mm-dd"
              showIcon
              className="w-full"
              placeholder="Desde"
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold">Fecha Hasta</label>
            <Calendar
              value={fechaHasta}
              onChange={(e) => {
                if (e.value instanceof Date || e.value === null) {
                  setFechaHasta(e.value);
                }
              }}
              dateFormat="yy-mm-dd"
              showIcon
              className="w-full"
              placeholder="Hasta"
            />
          </div>
          <Button
            icon="pi pi-search"
            label="Filtrar"
            className="p-button-warning"
            onClick={() => {
              setPage(0);
              cargarSolicitudes(descripcionFilter);
            }}
          />
          <Button
            icon="pi pi-times"
            label="Limpiar"
            className="p-button-info"
            onClick={limpiarFiltro}
          />

        </div>

        <DataTable
          value={solicitudes}
          paginator
          lazy
          rows={size}
          first={page * size}
          totalRecords={totalRecords}
          loading={loading}
          sortField={sortField}
          sortOrder={sortOrder}
          onPage={onPageChange}
          onSort={onSort}
          dataKey="idUsuario"
          responsiveLayout="scroll"
        >
          <Column field="idUsuario" header="ID" sortable />
          <Column field="ruc" header="RUC" sortable />
          <Column field="nombreCompleto" header="Nombre / Razón Social" sortable />
          <Column field="correoElectronico" header="Email" />
          <Column field="peticionesRealizadas" header="Peticiones Realizadas" />

          <Column
            header="Acciones"
            body={(row) => (
              <div className="flex gap-2">
              
                <Button
                  icon="pi pi-chart-pie"
                  className="p-button-success"
                  tooltip="Ver Movimientos"
                  onClick={() => {
                    setSolicitudSeleccionada(row);
                    setShowModalCrearEditar(true);
                  }}
                />



              </div>
            )}
          />
        </DataTable>
      </div>

      {/* Modal Crear/Editar */}
      <Dialog
        header={solicitudSeleccionada ? 'Ver Detalles' : 'Rechazar'}
        visible={showModalCrearEditar}
        onHide={() => setShowModalCrearEditar(false)}
        style={{ width: '50vw' }}
        breakpoints={{ '800px': '90vw', '640px': '100vw' }}
      >
        <HistoricoSolicitudesDetailsComponent
          onSuccess={() => {
            setShowModalCrearEditar(false);
            cargarSolicitudes();
          }}
          solicitud={solicitudSeleccionada}
          fechaDesde={fechaDesde}
          fechaHasta={fechaHasta}
        />
      </Dialog>
    </div>
  );
};

export default PeticionesComponent;
