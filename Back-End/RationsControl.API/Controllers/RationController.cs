using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RationsControl.API.DTOs;
using RationsControl.Data;

namespace RationsControl.API.Controllers
{
  [Route("api/[controller]")]
  [ApiController]
  public class RationController : ControllerBase
  {
    private readonly RationsContext _context;

    public RationController(RationsContext context)
    {
      _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Ration>>> GetRations()
    {
      return await _context.Rations
          .Include(r => r.User)
          .Include(r => r.Branch)
          .Where(r => r.IsActive)
          .ToListAsync();
    }

    [HttpPost]
    public async Task<ActionResult<Ration>> PostRation(CreateRationDto dto)
    {
      var ration = new Ration
      {
        Quantity = dto.Quantity,
        UserId = dto.UserId,
        BranchId = dto.BranchId,
        IsActive = true,
        CreatedAt = DateTime.UtcNow
      };

      _context.Rations.Add(ration);
      await _context.SaveChangesAsync();

      return CreatedAtAction(nameof(GetRations), new { id = ration.RationId }, ration);
    }

    // PUT: api/Ration/5 (Para editar la cantidad desde la app Angular)
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateRation(int id, [FromBody] UpdateRationDto dto)
    {
      var ration = await _context.Rations.FirstOrDefaultAsync(r => r.RationId == id && r.IsActive);

      if (ration == null)
      {
        return NotFound(new { message = $"No se encontró la ración con ID {id}" });
      }

      ration.Quantity = dto.Quantity;

      await _context.SaveChangesAsync();

      return NoContent(); // 204 Exitoso
    }

    // DELETE: api/Ration/5 (Soft Delete para el Administrador)
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteRation(int id)
    {
      var ration = await _context.Rations.FindAsync(id);

      if (ration == null)
      {
        return NotFound(new { message = $"No se encontró la ración con ID {id}" });
      }

      ration.IsActive = false;
      await _context.SaveChangesAsync();

      return NoContent(); // 204 Exitoso
    }
  }
}
