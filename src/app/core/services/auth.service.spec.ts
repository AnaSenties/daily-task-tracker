import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';
import { Router } from '@angular/router';

describe('AuthService', () => {
  let service: AuthService;
  let routerSpy: jasmine.SpyObj<Router>; // Creamos un espía para el Router

  beforeEach(() => {
    localStorage.clear();
    // 1. Creamos el espía (mock) del Router con los métodos que usa el AuthService
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    // 2. Configuramos el laboratorio inyectando el espía en lugar del Router real
    TestBed.configureTestingModule({
      providers: [
        AuthService,
        { provide: Router, useValue: routerSpy }
      ]
    });

    // 3. Obtenemos la instancia del servicio
    service = TestBed.inject(AuthService);

    // 4. Limpiamos el localStorage antes de cada prueba para no mezclar datos
    localStorage.clear();
  });

  it('debe crearse correctamente', () => {
    expect(service).toBeTruthy();
  });

  it('debe iniciar sin autenticación', () => {
    expect(service.isAuthenticated()).toBeFalse();
  });

  it('debe autenticar al usuario con credenciales válidas (login)', () => {
    // Actuamos
    const resultado = service.login('test@test.com', '1234');

    // Verificamos
    expect(resultado).toBeTrue();
    expect(service.isAuthenticated()).toBeTrue();
    expect(service.getToken()).toBe('fake-jwt-token-12345');
  });

  it('NO debe autenticar si los campos están vacíos', () => {
    const resultado = service.login('', '');

    expect(resultado).toBeFalse();
    expect(service.isAuthenticated()).toBeFalse();
  });

  it('debe cerrar sesión y redirigir al login (logout)', () => {
    // Primero hacemos login para tener un usuario
    service.login('test@test.com', '1234');

    // Actuamos: Cerramos sesión
    service.logout();

    // Verificamos que el estado se limpió
    expect(service.isAuthenticated()).toBeFalse();

    // Verificamos que el Router (nuestro espía) fue llamado a la ruta '/login'
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/login']);
  });
});
