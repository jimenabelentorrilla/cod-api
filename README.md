# Call of Duty Api

API REST desarrollada con NestJS para gestionar usuarios y sus conjuntos de objetos, habilidades y herramientas personalizadas que equipa el jugador.

---

## Descripción

Esta API backend permite manejar dos recursos principales:

- **Usuarios (`users`)**: creación, consulta, actualización y eliminación de usuarios.
- **Loadouts (`loadouts`)**: configuraciones personalizadas de armas y perks para cada usuario, que también pueden ser creadas, consultadas, actualizadas y eliminadas.

---

## Tecnologías
 
- NestJS  
- TypeScript  
- Prisma ORM  
- PostgreSQL  

---

## Endpoints

### Usuarios (`/users`)

 GET    | `/users`        Listar todos los usuarios        
 GET    | `/users/:id`    Obtener un usuario por ID        
 POST   | `/users`        Crear un nuevo usuario            
 PUT    | `/users/:id`    Actualizar un usuario existente   
 DELETE | `/users/:id`    Eliminar un usuario               

### Loadouts (`/loadouts`)
                   
 GET     `/loadouts`        Listar todos los loadouts            
 GET     `/loadouts/:id`    Obtener un loadout por ID             
 GET     `/loadouts/user/:userId`  Obtener loadouts de un usuario     
 POST    `/loadouts`        Crear un nuevo loadout                
 PUT     `/loadouts/:id`    Actualizar un loadout existente       
 DELETE  `/loadouts/:id`    Eliminar un loadout                   

---
