namespace FishTankAPI.Models;

public class FishTank
{
    public string Id { get; set; } = "";
    public string Name { get; set; } = "";
    public string Type { get; set; } = "";
    public string FishType { get; set; } = "";
    public double Acres { get; set; }
    public double FeedCost { get; set; }
    public string Status { get; set; } = "";
    public string CropStartDate { get; set; } = "";
    public string Owner { get; set; } = "";
    public int Capacity { get; set; }
    public int FishCount { get; set; }
    public WaterParams WaterParams { get; set; } = new();
    public List<FishDetail> FishDetails { get; set; } = new();
    public FeedingInfo Feeding { get; set; } = new();
    public AlertsHistory Alerts { get; set; } = new();
}

public class WaterParams
{
    public double Temperature { get; set; }
    public double Ph { get; set; }
    public double Oxygen { get; set; }
    public double Ammonia { get; set; }
    public string Quality { get; set; } = "";
}

public class FishDetail
{
    public string Species { get; set; } = "";
    public int Count { get; set; }
    public string Health { get; set; } = "";
    public int AgeMonths { get; set; }
}

public class FeedingInfo
{
    public string Schedule { get; set; } = "";
    public string LastFeeding { get; set; } = "";
    public string NextFeeding { get; set; } = "";
    public string MaintenanceStatus { get; set; } = "";
}

public class AlertsHistory
{
    public List<Alert> RecentAlerts { get; set; } = new();
    public List<string> MaintenanceHistory { get; set; } = new();
    public List<string> ActivityLogs { get; set; } = new();
    public List<string> Notifications { get; set; } = new();
}

public class Alert
{
    public string Message { get; set; } = "";
    public string Severity { get; set; } = "";
    public string Date { get; set; } = "";
}
