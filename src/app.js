    function generateExcuse() {
      let quien = ['El perro', 'Mi abuela', 'Mi gato', 'Su padre'];
      let accion = ['se comio', 'destruyo', 'mordio', 'elimino'];
      let que = ['mi tarea', 'mi telefono', 'mi carro'];
      let cuando = ['despues de clases', 'cuando dormia', 'en el gym', 'en el almuerzo', 'ayer'];

      let randomQuien = quien[Math.floor(Math.random() * quien.length)];
      let randomAccion = accion[Math.floor(Math.random() * accion.length)];
      let randomQue = que[Math.floor(Math.random() * que.length)];
      let randomCuando = cuando[Math.floor(Math.random() * cuando.length)];

      return `${randomQuien} ${randomAccion} ${randomQue} ${randomCuando}`;
    }

    window.onload = function() {
      document.getElementById("excuse").innerHTML = generateExcuse();
    };
