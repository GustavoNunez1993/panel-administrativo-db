import React, { useEffect, useState } from "react";
import { Card } from "primereact/card";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { Checkbox } from "primereact/checkbox";
import { Message } from "primereact/message";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { TabView, TabPanel } from "primereact/tabview";
import { Dropdown } from "primereact/dropdown";
import Swal from "sweetalert2";

import CuponService from "../../services/CuponService";
import UltimoCuponService from "../../services/UltimoCuponService";
import CuponRequisicionService from "../../services/CuponRequisicionService";
import { DetallePedido, PedidoCompleto } from "../../types/pedido";
import MiddlewareService from "../../services/MiddlewareService";

import UsuariosService from "../../services/UsuariosService";
import CajasService from "../../services/CajasService";
import FilialesService from "../../services/FilialService";

const DashboardComponent = () => {
  const [codigoFilial, setCodigoFilial] = useState("");
  const [codigoTerminalCaja, setCodigoTerminalCaja] = useState("");

  const [filiales, setFiliales] = useState<any[]>([]);
  const [cajas, setCajas] = useState<any[]>([]);

  const [tipoPedido, setTipoPedido] = useState<"R" | "V">("R");
  const [numeroCupon, setNumeroCupon] = useState("");
  const [numeroRequisicion, setNumeroRequisicion] = useState("");

  const [mensaje, setMensaje] = useState<{ tipo: string; texto: string } | null>(null);
  const [cupones, setCupones] = useState<DetallePedido[]>([]);
  const [enviando, setEnviando] = useState(false);
  const [tabIndex, setTabIndex] = useState(0);

  // =====================================
  // CARGA INICIAL DE FILIALES, CAJAS Y USER
  // =====================================
useEffect(() => {
  const cargarDatos = async () => {
    try {
      // 1) cargar usuario
      const usuario = await UsuariosService.me();

      // 2) cargar todas filiales y cajas
      const fil = await FilialesService.listarFilial();
      const caj = await CajasService.listarCajas();

      // 3) FILTRAR según IDs asignados al usuario
      const filialesFiltradas = fil.filter((f: any) =>
        usuario.filiales?.includes(f.id)
      );

      const cajasFiltradas = caj.filter((c: any) =>
        usuario.cajas?.includes(c.id)
      );

      // 4) aplicamos filtrado
      setFiliales(filialesFiltradas);
      setCajas(cajasFiltradas);

      // 5) seleccionar por defecto la primera asignada
      if (filialesFiltradas.length > 0) {
        setCodigoFilial(filialesFiltradas[0].codigo.padStart(2, "0"));
      }

      if (cajasFiltradas.length > 0) {
        setCodigoTerminalCaja(cajasFiltradas[0].codigo.padStart(2, "0"));
      }

    } catch (e) {
      console.log("❌ Error cargando datos iniciales:", e);
    }
  };

  cargarDatos();
}, []);


  // ================================
  // VALIDAR DUPLICADOS
  // ================================
  const existeCuponEnGrilla = (numero: string | number) =>
    cupones.some((item: any) => item.numeroCupon == numero);

  // ================================
  // AGREGAR ÚLTIMO CUPÓN
  // ================================
  const handleAgregarUltimoCupon = async () => {
    try {
      let pedido: PedidoCompleto;

      if (tipoPedido === "V") {
        pedido = await CuponService.agregarUltimoCuponVarejo(
          codigoFilial.padStart(2, "0"),
          codigoTerminalCaja.padStart(2, "0"),
          tipoPedido
        );
      } else {
        pedido = await UltimoCuponService.agregarUltimoCupon(
          Number(codigoFilial),
          codigoTerminalCaja.padStart(2, "0"),
          tipoPedido
        );
      }

      const numeroDetectado = pedido.numeroCupon ?? pedido.id ?? Math.random();

      if (existeCuponEnGrilla(numeroDetectado)) {
        setMensaje({ tipo: "error", texto: "El cupón ya existe en la grilla" });
        return;
      }

      const detallesConNumero = (pedido.detalles || []).map((d) => ({
        ...d,
        numeroCupon: numeroDetectado,
      }));

      setCupones((prev) => [...prev, ...detallesConNumero]);
      setMensaje({ tipo: "success", texto: "Último cupón agregado correctamente" });

    } catch (error) {
      setMensaje({ tipo: "error", texto: "Error al agregar último cupón" });
      Swal.fire("Error al agregar último cupón", "", "error");
    }
  };

  // ================================
  // AGREGAR CUPÓN MANUAL
  // ================================
  const handleAgregarCupon = async () => {
    if (!numeroCupon.trim()) {
      Swal.fire("Debe ingresar un número de cupón", "", "error");
      return;
    }

    if (existeCuponEnGrilla(numeroCupon)) {
      Swal.fire("El cupón ya existe en la grilla", "", "error");
      return;
    }

    try {
      let data: PedidoCompleto;

      if (tipoPedido === "V") {
        data = await CuponService.obtenerFacturaPorCuponVarejo(
          codigoFilial.padStart(2, "0"),
          codigoTerminalCaja.padStart(2, "0"),
          Number(numeroCupon),
          tipoPedido
        );
      } else {
        data = await CuponService.obtenerFacturaPorCupon(
          codigoFilial.padStart(2, "0"),
          codigoTerminalCaja.padStart(2, "0"),
          Number(numeroCupon),
          tipoPedido
        );
      }

      const detallesConNumero = (data.detalles || []).map((d) => ({
        ...d,
        numeroCupon,
      }));

      setCupones((prev) => [...prev, ...detallesConNumero]);
      setMensaje({ tipo: "success", texto: "Cupón cargado correctamente" });

    } catch (error) {
      setMensaje({ tipo: "error", texto: "Error al obtener los datos del cupón" });
    }
  };

  // ================================
  // AGREGAR REQUISICIÓN
  // ================================
  const handleAgregarRequisicion = async () => {
    if (!numeroRequisicion.trim()) {
      Swal.fire("Debe ingresar un número de requisición", "", "error");
      return;
    }

    if (existeCuponEnGrilla(numeroRequisicion)) {
      Swal.fire("La requisición ya existe en la grilla", "", "error");
      return;
    }

    try {
      const data = await CuponRequisicionService.obtenerPorRequisicion(
        codigoFilial.padStart(2, "0"),
        numeroRequisicion,
        codigoTerminalCaja.padStart(2, "0")
      );

      const detallesConNumero = (data.detalles || []).map((d) => ({
        ...d,
        numeroCupon: numeroRequisicion,
      }));

      setCupones((prev) => [...prev, ...detallesConNumero]);
      Swal.fire("Requisición agregada correctamente", "", "success");
      setNumeroRequisicion("");

    } catch (error) {
      Swal.fire("Error al obtener requisición", "", "error");
    }
  };

  // ================================
  // NORMALIZAR ERROR
  // ================================
  const normalizarMensajeError = (error: any): string => {
    let mensaje =
      error?.response?.data?.message ??
      error?.response?.data ??
      error?.message ??
      "Error al enviar el pedido";

    for (let i = 0; i < 5; i++) {
      if (typeof mensaje !== "string") break;
      const txt = mensaje.trim();
      if (!txt.startsWith("{")) break;
      try {
        mensaje = JSON.parse(txt).message;
      } catch {
        break;
      }
    }

    return typeof mensaje === "string" ? mensaje : "Error al enviar el pedido";
  };

  // ================================
  // ENVIAR A MIDDLEWARE
  // ================================
  const handleEnviarMiddleware = async () => {
    if (cupones.length === 0) {
      Swal.fire("No hay datos para enviar", "", "warning");
      return;
    }

    try {
      setEnviando(true);

      let numeroPedidoInterno = "ULTIMO";

      if (tabIndex === 0) {
        numeroPedidoInterno = `${tipoPedido}-${numeroCupon || "ULTIMO"}`;
      } else {
        numeroPedidoInterno = `R-${numeroRequisicion}`;
      }

      const pedido = {
        id: 0,
        numeroPedidoInterno,
        fecha: new Date().toISOString().slice(0, 19),
        iTiDE: 99,
        tipOpe: 1,
        detalles: cupones.map((d) => ({
          id: d.id,
          dCodInt: d.dCodInt ?? "",
          idCabecera: d.idCabecera ?? 0,
          producto: d.producto ?? "",
          cantidad: d.cantidad,
          precioUnitario: d.precioUnitario,
          cunidMed: d.cunidMed ?? "UNI",
          dinfItem: d.dinfItem ?? "",
          iAfecIVA: d.iAfecIVA ?? "0",
          dPropIVA: d.dPropIVA ?? "0",
          dTasaIVA: d.dTasaIVA ?? "0.0000",
        })),
      };

      await MiddlewareService.enviarDocumento(pedido);

      Swal.fire(
        "Enviado correctamente",
        `Pedido enviado al middleware\nN° Pedido: ${numeroPedidoInterno}`,
        "success"
      );

    } catch (error: any) {
      const mensajeBackend = normalizarMensajeError(error);
      Swal.fire("Error al enviar el pedido", mensajeBackend, "error");
    } finally {
      setEnviando(false);
    }
  };

  // ================================
  // ELIMINAR ITEM
  // ================================
  const eliminarCupon = (index: number) =>
    setCupones((prev) => prev.filter((_, i) => i !== index));

  const titulo = tabIndex === 0 ? "Agregar Ítems por Cupón" : "Agregar Ítems por Requisición";

  return (
    <div className="text-sm" style={{ maxWidth: "900px", margin: "0 auto" }}>
      <h3 className="text-center mb-3 font-bold text-900">{titulo}</h3>

      <Card className="mb-2 shadow-2">
        <div className="grid">
          <div className="col-6">
            <label>Código Filial</label>

            {/* CAMBIO: InputText → Dropdown */}
            <Dropdown
              value={codigoFilial}
              options={filiales}
              optionLabel="codigo"
              optionValue="codigo"
              placeholder="Seleccione filial"
              className="w-full"
              onChange={(e) => setCodigoFilial(e.value)}
            />
          </div>

          <div className="col-6">
            <label>Código Terminal Caja</label>

            {/* CAMBIO: InputText → Dropdown */}
            <Dropdown
              value={codigoTerminalCaja}
              options={cajas}
              optionLabel="codigo"
              optionValue="codigo"
              placeholder="Seleccione caja"
              className="w-full"
              onChange={(e) => setCodigoTerminalCaja(e.value)}
            />
          </div>
        </div>
      </Card>

      {/* TABVIEW ORIGINAL */}
      <TabView activeIndex={tabIndex} onTabChange={(e) => setTabIndex(e.index)}>
        <TabPanel header="Agregar Cupón">
          <Card className="shadow-2 mb-3">
            <h5>Agregar Último Cupón</h5>
            <Button
              className="w-full"
              severity="warning"
              onClick={handleAgregarUltimoCupon}
              label="Agregar Último Cupón"
            />
          </Card>

          <Card className="shadow-2">
            <h5>Agregar Cupón Manual</h5>

            <div className="flex align-items-center gap-3 mb-2 mt-2 text-sm">
              <Checkbox checked={tipoPedido === "R"} onChange={() => setTipoPedido("R")} />
              <label>REQUISICIÓN</label>

              <Checkbox checked={tipoPedido === "V"} onChange={() => setTipoPedido("V")} />
              <label>VAREJO</label>
            </div>

            <InputText
              placeholder="Ingrese número de cupón"
              className="w-full mb-2"
              value={numeroCupon}
              onChange={(e) => setNumeroCupon(e.target.value)}
            />

            <Button label="Agregar Cupón" className="w-full" onClick={handleAgregarCupon} />
          </Card>
        </TabPanel>

        <TabPanel header="Agregar Requisición">
          <Card className="shadow-2">
            <h5>Agregar Requisición</h5>

            <InputText
              placeholder="Ingrese número de requisición"
              className="w-full mb-2"
              value={numeroRequisicion}
              onChange={(e) => setNumeroRequisicion(e.target.value)}
            />

            <Button
              label="Agregar Requisición"
              className="p-button-info w-full p-button-sm font-semibold"
              onClick={handleAgregarRequisicion}
            />
          </Card>
        </TabPanel>
      </TabView>

      {/* TABLA ORIGINAL */}
      {cupones.length > 0 && (
        <Card className="mt-3 shadow-2">
          <div className="flex justify-content-between align-items-center mb-3">
            <h5>Cupones Agregados</h5>

            <Button
              label="Enviar a middleware"
              icon="pi pi-send"
              className="p-button-success p-button-sm"
              onClick={handleEnviarMiddleware}
              loading={enviando}
            />
          </div>

          <DataTable value={cupones} paginator rows={5} stripedRows responsiveLayout="scroll" size="small">
            <Column field="id" header="ID Detalle" />
            <Column field="dCodInt" header="Cod. Interno" />
            <Column field="producto" header="Producto" />
            <Column field="cantidad" header="Cant." />

            <Column
              field="precioUnitario"
              header="Precio Unit."
              body={(row: DetallePedido) =>
                row.precioUnitario?.toLocaleString("es-PY", {
                  minimumFractionDigits: 0,
                  maximumFractionDigits: 0,
                })
              }
            />

            <Column field="cunidMed" header="U. Medida" />
            <Column field="dinfItem" header="Info Item" />
            <Column field="iAfecIVA" header="Afecta IVA" />
            <Column field="dPropIVA" header="Prop. IVA" />
            <Column field="dTasaIVA" header="Tasa IVA" />

            <Column
              header="Acción"
              body={(_, { rowIndex }) => (
                <Button icon="pi pi-trash" className="p-button-danger p-button-sm" onClick={() => eliminarCupon(rowIndex)} />
              )}
            />
          </DataTable>
        </Card>
      )}

      {mensaje && (
        <div className="mt-2">
          <Message severity={mensaje.tipo === "success" ? "success" : "error"} text={mensaje.texto} />
        </div>
      )}
    </div>
  );
};

export default DashboardComponent;
