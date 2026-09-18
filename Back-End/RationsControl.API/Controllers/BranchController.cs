using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RationsControl.API.DTOs;
using RationsControl.Data;

namespace RationsControl.API.Controllers
{
  [Route("api/[controller]")]
  [ApiController]
  public class BranchController : ControllerBase
  {
    private readonly RationsContext _context;

    public BranchController(RationsContext context)
    {
      _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Branch>>> GetBranches()
    {
      return await _context.Branches.Where(b => b.IsActive).ToListAsync();
    }

    [HttpPost]
    public async Task<ActionResult<Branch>> PostBranch(CreateBranchDto dto)
    {
      var branch = new Branch
      {
        Name = dto.Name,
        Address = dto.Address,
        IsActive = true,
        CreatedAt = DateTime.UtcNow
      };

      _context.Branches.Add(branch);
      await _context.SaveChangesAsync();

      return CreatedAtAction(nameof(GetBranches), new { id = branch.BranchId }, branch);
    }
  }
}
