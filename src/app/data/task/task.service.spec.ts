import { TestBed } from '@angular/core/testing';

import { TaskService } from './task.service';

describe('TaskService', () => {
  let service: TaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  // Prueba 2: Que inicie con las 2 tareas de prueba que pusimos
  it('debe iniciar con 2 tareas', () => {
    expect(service.tasks().length).toBe(2);
  });

  //Prueba 3: Que podamos agregar una tareas
  it('debe agregar una nueva tarea', () =>{
    service.addTask({ title:'Tarea de prueba', description:'Test'});

    //Verifificamos: Ahora deberia haber 3 tareas
    expect(service.tasks().length).toBe(3);
    expect(service.tasks()[2].title).toBe('Tarea de prueba')
  })

  //Prueba 4: Que podamos eliminar una tarea
    it('debe eiliminar una tarea por su ID', () =>{
      //Agregamos el ID de la primera tarea (la de "Aprende Angular")
      const idParaEliminar = service.tasks()[0].id;

      //Actuamos: la eliminamos
      service.deleteTask(idParaEliminar);

      //Verificamos: Ahora solo debe quedar 1 tarea y la eliminada ya no debe existir
      expect(service.tasks().length).toBe(1);
      expect(service.tasks().find(t => t.id === idParaEliminar)).toBeUndefined();
    })

  it('debe cambiar el estado de una tarea toggle', () => {

    const tareaOriginal = service.tasks()[0];
    expect(tareaOriginal.completed).toBeFalse();
    service.toggleTask(tareaOriginal.id);

    const tareaModificada = service.tasks()[0];
    expect(tareaModificada.completed).toBeTrue();
  })

});
