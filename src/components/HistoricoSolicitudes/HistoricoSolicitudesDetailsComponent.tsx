import React, { useEffect, useRef, useState } from 'react';
import { Toast } from 'primereact/toast';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { TabView, TabPanel } from 'primereact/tabview';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

import { SolicitudHistorico } from '../Solicitudes/interfaces/ISolicitudHistorico';
import { SolicitudDetailsHistorico } from '../Solicitudes/interfaces/ISolicitudDetailsHistorico';
import SolicitudesHistoricoService from '../../services/SolicitudesHistoricoService';

ChartJS.register(ArcElement, Tooltip, Legend);

interface SolicitudFormProps {
  onSuccess: () => void;
  solicitud?: SolicitudHistorico | null;
  fechaDesde?: Date | null;
  fechaHasta?: Date | null;
}

const HistoricoSolicitudesDetailsComponent: React.FC<SolicitudFormProps> = ({
  onSuccess,
  solicitud,
  fechaDesde,
  fechaHasta,
}) => {
  const toast = useRef<Toast>(null);
  const [detalleSolicitud, setDetalleSolicitud] = useState<SolicitudDetailsHistorico[]>([]);
  const [loadingDetalles, setLoadingDetalles] = useState(false);

  useEffect(() => {
    const ejecutar = async () => {
      if (
        !loadingDetalles &&
        solicitud?.idUsuario &&
        fechaDesde &&
        fechaHasta
      ) {
        const fDesde = fechaDesde.toISOString().split('T')[0];
        const fHasta = fechaHasta.toISOString().split('T')[0];
        await getDetalles(solicitud, fDesde, fHasta);
      }
    };
    ejecutar();
  }, [solicitud, fechaDesde, fechaHasta]);

  const getDetalles = async (
    data: SolicitudHistorico,
    fechaDesde: string,
    fechaHasta: string
  ) => {
    if (loadingDetalles) return;
    setLoadingDetalles(true);

    try {
      const response = await SolicitudesHistoricoService.verDetallesSolicitud(
        data,
        fechaDesde,
        fechaHasta
      );

      const detalles: SolicitudDetailsHistorico[] = response.map((item: any) => ({
        idUsuario: item.idUsuario,
        fechaConsulta: item.fechaConsulta,
        mensajeRespuesta: item.mensajeRespuesta,
        ruc: item.ruc,
        nombreCompleto: item.nombreCompleto,
        estado: item.estado,
        resultadoConsulta: item.resultadoConsulta,
      }));

      setDetalleSolicitud(detalles);

      /*toast.current?.show({
        severity: 'success',
        summary: 'Éxito',
        detail: response.mensaje || 'Solicitud cargada correctamente',
        life: 4000,
      });*/
    } catch (error: any) {
      const message =
        error?.response?.data?.mensaje ??
        error?.message ??
        'No se pudo obtener los detalles';

      toast.current?.show({
        severity: 'error',
        summary: 'Error',
        detail: message,
        life: 4000,
      });
    } finally {
      setLoadingDetalles(false);
    }
  };

  const formatFecha = (value: string) => {
    const date = new Date(value);
    return date.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  return (
    <div className="p-fluid">
      <Toast ref={toast} />

      <TabView activeIndex={0}>
        <TabPanel header="Resumen">
          {solicitud && (
            <div className="card mb-3">
              <div className="mt-4" style={{ maxWidth: '400px', margin: '0 auto' }}>
                <h2 className="mb-4">Estadísticas de Peticiones</h2>
                <Doughnut
                  data={{
                    labels: [
                      'Peticiones Exitosas: ' + (Number(solicitud.peticionesExitosas) || 0),
                      'Peticiones Erróneas: ' + (Number(solicitud.peticionesErroneas) || 0),
                    ],
                    datasets: [
                      {
                        label: 'Total',
                        data: [
                          Number(solicitud.peticionesExitosas) || 0,
                          Number(solicitud.peticionesErroneas) || 0,
                        ],
                        backgroundColor: ['#36A2EB', '#FF6384'],
                        borderColor: ['#fff', '#fff'],
                        borderWidth: 1,
                      },
                    ],
                  }}
                  options={{
                    responsive: true,
                    plugins: {
                      legend: {
                        position: 'top',
                        labels: {
                          font: {
                            size: 16,
                            weight: 'bold',
                          },
                        },
                      },
                      tooltip: {
                        callbacks: {
                          label: (context) => `${context.label}: ${context.parsed}`,
                        },
                      },
                    },
                  }}
                />
              </div>
            </div>
          )}
        </TabPanel>
        <TabPanel header="Detalle">
          <DataTable value={detalleSolicitud} responsiveLayout="scroll">
            <Column
              field="fechaConsulta"
              header="Fecha Consulta"
              body={(rowData) => formatFecha(rowData.fechaConsulta)}
            />
            <Column field="mensajeRespuesta" header="Mensaje Respuesta" />
            <Column field="ruc" header="RUC Consultado" />
            <Column field="resultadoConsulta" header="Resultado Consulta" />
          </DataTable>
        </TabPanel>
      </TabView>
    </div>
  );
};

export default HistoricoSolicitudesDetailsComponent;
