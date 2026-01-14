import React, { useEffect, useState } from 'react';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { Column } from 'primereact/column';
import { DataTable, DataTablePageEvent, DataTableSortEvent } from 'primereact/datatable';
import { Dialog } from 'primereact/dialog';
import { Solicitud } from './interfaces/ISolicitud';
import { SortOrder } from 'primereact/api';
import SolicitudesService from '../../services/SolicitudesService';
import SolicitudFormComponent from './SolicitudFormComponent';
import SolicitudFormAprobacionComponent from './SolicitudFormAprobacionComponent';
import SolicitudFormRechazoComponent from './SolicitudFormRechazoComponent';
import SolicitudFormAprobacionDetallesComponent from './SolicitudFormAprobacionDetallesComponent';

const SolicitudesActivasComponent = () => {
  const [solicitudes, setSolicitudes] = useState<Solicitud[]>([]);
  const [solicitudSeleccionada, setSolicitudSeleccionada] = useState<Solicitud | null>(null);
  const [solicitudSeleccionadaAprobacion, setSolicitudSeleccionadaAprobacion] = useState<Solicitud | null>(null);
  const [solicitudSeleccionadaRechazo, setSolicitudSeleccionadaRechazo] = useState<Solicitud | null>(null);
  const [descripcionFilter, setDescripcionFilter] = useState('');
  const [loading, setLoading] = useState(false);
  const [totalRecords, setTotalRecords] = useState(0);
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);
  const [sortField, setSortField] = useState('id');
  const [sortOrder, setSortOrder] = useState<SortOrder>(1);

  const [showModalCrearEditar, setShowModalCrearEditar] = useState(false);
  const [showModalAprobacion, setShowModalAprobacion] = useState(false);
  const [showModalRechazo, setShowModalRechazo] = useState(false);

  const [showModalMotivoRechazo, setShowModalMotivoRechazo] = useState(false);
  const [motivoRechazo, setMotivoRechazo] = useState('');
  const [nombreCompleto, setNombreCompleto] = useState('');
  const [ruc, setRuc] = useState('');

  const verDetalleSolicitudHandler = async (solicitud: Solicitud) => {
    try {
      const solicitudActualizada = await SolicitudesService.verDetallesSolicitud(solicitud);
      console.log('👉 Solicitud actualizada:', solicitudActualizada); // debe tener los campos como ruc, div, etc.
      setSolicitudSeleccionadaAprobacion(solicitudActualizada);
      setShowModalAprobacion(true);
    } catch (error) {
      console.error('Error al obtener detalles de la solicitud', error);
    }
  };


  const cargarSolicitudes = async (filtro?: string) => {
    setLoading(true);
    try {
      const response = await SolicitudesService.filterAprobadas({
        page,
        size,
        order: sortField,
        asc: sortOrder === 1,
        parametro: filtro ?? descripcionFilter,
      });
      setSolicitudes(response.content);
      setTotalRecords(response.totalElements);
    } catch (err) {
      console.error('Error al cargar solicitudes', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarSolicitudes();
  }, [page, size, sortField, sortOrder]);

  const onPageChange = (e: DataTablePageEvent) => {
    setPage(e.page ?? 0);
    setSize(e.rows ?? 10);
  };

  const onSort = (e: DataTableSortEvent) => {
    setSortField(e.sortField ?? 'id');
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
        <h2 className="mb-3">Listado de Solicitudes Aprobadas</h2>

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
          dataKey="id"
          responsiveLayout="scroll"
        >
          <Column field="id" header="ID" sortable />
          <Column field="ruc" header="RUC" sortable />
          <Column field="nombreCompleto" header="Nombre / Razón Social" sortable />
          <Column field="div" header="DIV" />
          <Column field="correoElectronico" header="E-Mail" />
          <Column field="motivoUsoSolicitud" header="Motivo Uso" sortable />
          <Column
            field="esFacturador"
            header="Facturador?"
            body={(row) => (row.esFacturador ? 'Sí' : 'No')}
          />
          <Column field="estado" header="Estado" sortable />
          <Column
            header="Acciones"
            body={(row) => (
              <div className="flex gap-2">
                <Button
                  icon="pi pi-align-justify"
                  className="p-button-secondary"
                  tooltip="Ver Detalle Usuarios"
                  disabled={row.estado !== 'APROBADO'}
                  onClick={() => verDetalleSolicitudHandler(row)}
                />

                <Button
                  icon="pi pi-chart-pie"
                  className="p-button-success"
                  tooltip="Ver Movimientos"
                  onClick={() => {
                    setSolicitudSeleccionada(row);
                    setShowModalCrearEditar(true);
                  }}
                />
                <Button
                  icon="pi pi-pencil"
                  className="p-button-warning"
                  tooltip="Editar Opciones"
                  onClick={() => {
                    setSolicitudSeleccionada(row);
                    setShowModalCrearEditar(true);
                  }}
                />
                <Button
                  icon="pi pi-times"
                  className="p-button-danger"
                  tooltip="Anular Registro"
                  onClick={() => {
                    setSolicitudSeleccionadaRechazo(row);
                    setShowModalRechazo(true);
                  }}
                />

                {row.estado === 'RECHAZADO' && (
                  <Button
                    icon="pi pi-info-circle"
                    className="p-button-info"
                    tooltip="Ver motivo de rechazo"
                    onClick={() => {
                      setMotivoRechazo(row?.motivoRechazo || 'Sin motivo especificado');
                      setNombreCompleto(row?.nombreCompleto || 'Sin Cliente especificado');
                      setRuc(row?.ruc || 'Sin Ruc especificado');
                      setShowModalMotivoRechazo(true);
                    }}
                  />
                )}

              </div>
            )}
          />
        </DataTable>
      </div>

      {/* Modal Crear/Editar */}
      <Dialog
        header={solicitudSeleccionada ? 'Editar Solicitud' : 'Crear Nueva Solicitud'}
        visible={showModalCrearEditar}
        onHide={() => setShowModalCrearEditar(false)}
        style={{ width: '50vw' }}
        breakpoints={{ '800px': '90vw', '640px': '100vw' }}
      >
        <SolicitudFormComponent
          onSuccess={() => {
            setShowModalCrearEditar(false);
            cargarSolicitudes();
          }}
          solicitud={solicitudSeleccionada}
        />
      </Dialog>

      {/* Modal Aprobación */}
      <Dialog
        header="Ver Detalles"
        visible={showModalAprobacion}
        onHide={() => setShowModalAprobacion(false)}
        style={{ width: '50vw' }}
        breakpoints={{ '800px': '90vw', '640px': '100vw' }}
      >
        <SolicitudFormAprobacionDetallesComponent
          onSuccess={() => {
            setShowModalAprobacion(false);
            cargarSolicitudes();
          }}
          solicitud={solicitudSeleccionadaAprobacion}
        />
      </Dialog>

      {/* Modal Rechazo */}
      <Dialog
        header="Rechazar Solicitud"
        visible={showModalRechazo}
        onHide={() => setShowModalRechazo(false)}
        style={{ width: '50vw' }}
        breakpoints={{ '800px': '90vw', '640px': '100vw' }}
      >
        <SolicitudFormRechazoComponent
          onSuccess={() => {
            setShowModalRechazo(false);
            cargarSolicitudes();
          }}
          solicitud={solicitudSeleccionadaRechazo}
        />
      </Dialog>

      {/* Modal motivo Rechazo */}

      <Dialog
        header="Detalles del Motivo de Rechazo"
        visible={showModalMotivoRechazo}
        onHide={() => setShowModalMotivoRechazo(false)}
        style={{ width: '40vw' }}
        breakpoints={{ '960px': '95vw', '640px': '100vw' }}
        footer={
          <div className="flex justify-content-end">
            <Button
              label="Cerrar"
              icon="pi pi-times"
              className="p-button-text"
              onClick={() => setShowModalMotivoRechazo(false)}
            />
          </div>
        }
      >
        <p style={{ whiteSpace: 'pre-line', color: 'gray' }}>
          <strong><h2> {'Cliente: ' + nombreCompleto}</h2></strong></p>
        <p style={{ whiteSpace: 'pre-line', color: 'gray' }}>
          <strong><h2> {'Ruc: ' + ruc}</h2></strong></p>
        <p style={{ whiteSpace: 'pre-line', color: 'orange' }}>
          <strong><h2> {motivoRechazo}</h2></strong></p>
      </Dialog>

    </div>
  );
};

export default SolicitudesActivasComponent;
