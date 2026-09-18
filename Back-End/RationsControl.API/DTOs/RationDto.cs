namespace RationsControl.API.DTOs
{
  public class CreateRationDto
  {
    public int Quantity { get; set; }
    public int UserId { get; set; }
    public int BranchId { get; set; }
  }
}
