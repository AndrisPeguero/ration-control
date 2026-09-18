using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;


namespace RationsControl.Data
{
  public class Ration : BaseEntity
  {
    [Key]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int RationId { get; set; }

    [Required]
    public int Quantity { get; set; }

    public int UserId { get; set; }

    [ForeignKey("UserId")]
    public virtual User User { get; set; }

    public int BranchId { get; set; }

    [ForeignKey("BranchId")]
    public virtual Branch Branch { get; set; }
  }
}
