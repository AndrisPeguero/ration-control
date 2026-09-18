using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;


namespace RationsControl.Data
{
  public class Branch : BaseEntity
  {
    [Key]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int BranchId { get; set; }

    [Required]
    [StringLength(150)]
    public string Name { get; set; }

    [StringLength(250)]
    public string Address { get; set; }
  }
}
