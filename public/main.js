// =======================================================
// Backend Process Management for Neutralinojs
// =======================================================

// Variables de estado
let backendProcess = null;
let backendReady = false;
const BACKEND_PORT = 3002; // Asegúrate de que este es el puerto que usa tu NestJS
let fileSystemProcess = null;
let fileSystemReady = false;
const FILESYSTEM_PORT = 3003; // Puerto para el servicio de sistema de archivos
// Función auxiliar para esperar a que el backend esté listo
async function waitForBackend(maxAttempts = 30) {
    for (let i = 0; i < maxAttempts; i++) {
        try {
            const response = await fetch(`http://localhost:${BACKEND_PORT}/health`, {
                method: 'GET',
                signal: AbortSignal.timeout(1000)
            });

            if (response.ok) {
                console.log('Backend está listo!');
                backendReady = true;

                // Notificar al frontend (Angular)
                window.dispatchEvent(new CustomEvent('backend-ready'));
                return true;
            }
        } catch (error) {
            // Backend aún no está listo, esperar
            console.log(`Esperando backend... intento ${i + 1}/${maxAttempts}`);
            await new Promise(resolve => setTimeout(resolve, 1000));
        }
    }
    throw new Error('El backend no respondió a tiempo');
}


async function startBackend() {
    // 🛡️ Prevención de doble ejecución
    if (backendProcess) {
        console.warn('El backend ya está en ejecución o iniciándose. Abortando.');
        return;
    }

    try {
        console.log('Iniciando backend...');

        // 1. Identificar el nombre del binario según el OS
        let backendExe = '';
        if (NL_OS === 'Windows') {
            backendExe = 'sistema-personal-confianza-win.exe';
        } else if (NL_OS === 'Linux') {
            backendExe = 'sistema-personal-confianza-linux';
        } else { // macOS
            backendExe = 'sistema-personal-confianza-macos';
        }

        // 2. Ruta al ejecutable (asumiendo que Neutralino CWD es la raíz o resources)
        // La ruta 'resources/backend/' es la más segura si el código está en resources/js/
        const backendPath = `resources/backend/${backendExe}`;
        console.log(`Ruta del Backend: ${backendPath}`);

        // 3. Ejecutar el binario directamente
        backendProcess = await Neutralino.os.execCommand(
            `"${backendPath}"`,
            { background: true }
        );

        console.log('Backend iniciado con PID:', backendProcess.pid);

        // Esperar a que el backend esté listo
        await waitForBackend();

    } catch (error) {
        console.error('Error al iniciar backend:', error);

        // ⚠️ Si el inicio falla, limpiamos la referencia
        backendProcess = null;

        await Neutralino.os.showMessageBox(
            'Error de Inicio',
            'No se pudo iniciar el servidor backend. Por favor, reinicie la aplicación. Error: ' + error.message,
            'OK',
            'ERROR'
        );
    }
}


async function stopBackend() {
    if (backendProcess && backendProcess.pid) {
        const pid = backendProcess.pid;
        try {
            console.log('Deteniendo backend con PID:', pid);

            // 🛑 Cierre forzado por PID (taskkill /F en Windows, kill -9 en Unix)
            if (NL_OS === 'Windows') {
                await Neutralino.os.execCommand(`taskkill /PID ${pid} /F`);
            } else {
                await Neutralino.os.execCommand(`kill -9 ${pid}`);
            }

            console.log('Backend detenido');
        } catch (error) {
            console.error(`Error al intentar detener backend (PID: ${pid}).`, error);
        } finally {
            // Limpiar la referencia *siempre* para un estado limpio
            backendProcess = null;
            backendReady = false;
        }
    }
}

async function startFileSystem(){
  if (fileSystemProcess) {
    console.warn('El backend ya está en ejecución o iniciándose. Abortando.');
    return;
  }

  try {
    console.log('Iniciando fs...');

    // 1. Identificar el nombre del binario según el OS
    let backendExe = '';
    if (NL_OS === 'Windows') {
      backendExe = 'spc-fs-win.exe';
    } else if (NL_OS === 'Linux') {
      backendExe = 'spc-fs-linux';
    } else { // macOS
      backendExe = 'spc-fs-macos';
    }

    // 2. Ruta al ejecutable (asumiendo que Neutralino CWD es la raíz o resources)
    // La ruta 'resources/backend/' es la más segura si el código está en resources/js/
    const backendPath = `resources/backend/${backendExe}`;
    console.log(`Ruta del fs: ${backendPath}`);

    // 3. Ejecutar el binario directamente
    fileSystemProcess = await Neutralino.os.execCommand(
      `"${backendPath}"`,
      { background: true }
    );

    console.log('FS iniciado con PID:', fileSystemProcess.pid);

  }catch (error) {
    console.error('Error al iniciar fs:', error);

    // ⚠️ Si el inicio falla, limpiamos la referencia
     fileSystemProcess = null;

    await Neutralino.os.showMessageBox(
      'Error de Inicio',
      'No se pudo iniciar el servidor fs. Por favor, reinicie la aplicación. Error: ' + error.message,
      'OK',
      'ERROR'
    );
  }


}

async function stopFileSystem() {
  if (fileSystemProcess && fileSystemProcess.pid) {
    const pid = fileSystemProcess.pid;
    try {
      console.log('Deteniendo fs con PID:', pid);

      // 🛑 Cierre forzado por PID (taskkill /F en Windows, kill -9 en Unix)
      if (NL_OS === 'Windows') {
        await Neutralino.os.execCommand(`taskkill /PID ${pid} /F`);
      } else {
        await Neutralino.os.execCommand(`kill -9 ${pid}`);
      }

      console.log('FS detenido');
    } catch (error) {
      console.error(`Error al intentar detener FS (PID: ${pid}).`, error);
    } finally {
      // Limpiar la referencia *siempre* para un estado limpio
      fileSystemProcess = null;
      fileSystemReady = false;
    }
  }
}

// =======================================================
// Flujo de la Aplicación
// =======================================================

// 1. Inicializar Neutralino
Neutralino.init();

// 2. Iniciar backend al cargar
startBackend();
startFileSystem();
// 3. Detener backend cuando se cierra la app
Neutralino.events.on('windowClose', async () => {
    await stopBackend();
    await stopFileSystem();
    // ⚠️ Asegúrate de salir de Neutralino DESPUÉS de detener el backend
    await Neutralino.app.exit();
});

// 4. Manejar errores no capturados
window.addEventListener('unhandledrejection', (event) => {
    console.error('Error no manejado (promesa rechazada):', event.reason);
});
