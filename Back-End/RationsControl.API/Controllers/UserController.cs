using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RationsControl.API.DTOs;
using RationsControl.Data;
 

namespace RationsControl.API.Controllers
{
  [Route("api/[controller]")]
  [ApiController]
  public class UserController : ControllerBase
  {
    private readonly RationsContext _context;

    public UserController(RationsContext context)
    {
      _context = context;
    }

    // GET: api/User
    [HttpGet]
    public async Task<ActionResult> GetUsers()
    {
      var users = await _context.Users
          .Include(u => u.Branch)
          .Where(u => u.IsActive)
          .Select(u => new
          {
            u.UserId,
            u.FullName,
            u.Username,
            u.Role,
            u.BranchId,
            BranchName = u.Branch != null ? u.Branch.Name : "Sin Asignar",
            u.IsActive,
            u.CreatedAt
          })
          .ToListAsync();

      return Ok(users);
    }

    // GET: api/User/5
    [HttpGet("{id}")]
    public async Task<ActionResult> GetUser(int id)
    {
      var user = await _context.Users
          .Include(u => u.Branch)
          .Where(u => u.IsActive && u.UserId == id)
          .Select(u => new
          {
            u.UserId,
            u.FullName,
            u.Username,
            u.Role,
            u.BranchId,
            BranchName = u.Branch != null ? u.Branch.Name : "Sin Asignar",
            u.IsActive,
            u.CreatedAt
          })
          .FirstOrDefaultAsync();

      if (user == null)
        return NotFound(new { message = "Usuario no encontrado." });

      return Ok(user);
    }

    // POST: api/User
    [HttpPost]
    public async Task<ActionResult> PostUser([FromBody] CreateUserDto dto)
    {
      // Validar si el username ya existe entre los usuarios activos
      bool exists = await _context.Users.AnyAsync(u => u.Username.ToLower() == dto.Username.ToLower() && u.IsActive);
      if (exists)
      {
        return BadRequest(new { message = "El nombre de usuario ya está registrado." });
      }

      var user = new User
      {
        FullName = dto.FullName,
        Username = dto.Username,
        PasswordHash = dto.Password, // De momento guardado directo
        Role = dto.Role,
        BranchId = dto.BranchId,
        IsActive = true,
        CreatedAt = DateTime.UtcNow
      };

      _context.Users.Add(user);
      await _context.SaveChangesAsync();

      return Ok(new { message = "Usuario creado exitosamente.", userId = user.UserId });
    }

    // PUT: api/User/5
    [HttpPut("{id}")]
    public async Task<IActionResult> PutUser(int id, [FromBody] UpdateUserDto dto)
    {
      var user = await _context.Users.FindAsync(id);

      if (user == null || !user.IsActive)
      {
        return NotFound(new { message = "Usuario no encontrado." });
      }

      user.FullName = !string.IsNullOrEmpty(dto.FullName) ? dto.FullName : user.FullName;
      user.Role = !string.IsNullOrEmpty(dto.Role) ? dto.Role : user.Role;
      user.BranchId = dto.BranchId ?? user.BranchId;

      if (!string.IsNullOrEmpty(dto.Password))
      {
        user.PasswordHash = dto.Password;
      }

      await _context.SaveChangesAsync();

      return Ok(new { message = "Usuario actualizado correctamente." });
    }

    // DELETE: api/User/5 (Soft Delete)
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteUser(int id)
    {
      var user = await _context.Users.FindAsync(id);

      if (user == null || !user.IsActive)
      {
        return NotFound(new { message = "Usuario no encontrado." });
      }

      user.IsActive = false; // Borrado lógico
      await _context.SaveChangesAsync();

      return Ok(new { message = "Usuario desactivado exitosamente." });
    }
  }
}
