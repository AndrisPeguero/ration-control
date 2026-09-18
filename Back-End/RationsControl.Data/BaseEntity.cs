using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RationsControl.Data
{
  public abstract class BaseEntity
  {
    // Estado del registro para borrado lógico (Soft Delete)
    public bool IsActive { get; set; } = true;

    // Auditoría de fechas
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? UpdatedAt { get; set; }

    // Auditoría de usuarios (Opcional pero muy recomendada)
    public int? CreatedByUserId { get; set; }
    public int? UpdatedByUserId { get; set; }
  }
}
