import React, { useRef, useState } from 'react';
import { FileUpload, FileUploadHandlerEvent } from 'primereact/fileupload';
import { Toast } from 'primereact/toast';
import { ProgressSpinner } from 'primereact/progressspinner';
import FileUploadService from '../../services/fileUploadService';

const UploadFileComponent = () => {
  const toast = useRef<Toast>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleCustomUpload = async (event: FileUploadHandlerEvent) => {
    const file = event.files?.[0];

    if (!file) {
      toast.current?.show({
        severity: 'warn',
        summary: 'Advertencia',
        detail: 'Debes seleccionar un archivo .txt',
        life: 3000
      });
      return;
    }

    setIsUploading(true);

    try {
      await FileUploadService.uploadFile(file);
      toast.current?.show({
        severity: 'success',
        summary: 'Éxito',
        detail: 'Archivo subido correctamente',
        life: 4000
      });

      event.options.clear(); // limpia la vista de archivos seleccionados
    } catch (error) {
      console.error(error);
      toast.current?.show({
        severity: 'error',
        summary: 'Error',
        detail: 'Error al subir el archivo',
        life: 4000
      });
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="flex justify-content-center align-items-center min-h-screen">
      <Toast ref={toast} />
      <div className="surface-card p-4 shadow-2 border-round w-full md:w-30rem">
        <h2 className="text-xl font-bold mb-4">Subir Archivo TXT</h2>

        <FileUpload
          name="file"
          accept=".txt"
          maxFileSize={100000000}
          customUpload
          uploadHandler={handleCustomUpload}
          mode="advanced"
          chooseLabel="Seleccionar"
          uploadLabel="Procesar"
          cancelLabel="Cancelar"
          disabled={isUploading}
          emptyTemplate={<p className="m-0">Arrastra y suelta tu archivo TXT aquí</p>}
        />

        {isUploading && (
          <div className="flex justify-content-center align-items-center mt-4">
            <ProgressSpinner style={{ width: '40px', height: '40px' }} strokeWidth="4" />
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadFileComponent;
