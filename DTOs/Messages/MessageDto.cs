namespace LeaveManagementAPI.DTOs
{
    public class MessageDto
    {
        public int Id { get; set; }

        public string Sender { get; set; } = string.Empty;

        public string Subject { get; set; } = string.Empty;

        public string Body { get; set; } = string.Empty;

        public bool IsRead { get; set; }

        public DateTime CreatedAt { get; set; }
    }
}