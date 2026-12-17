using FishTankAPI.DTOs;

namespace FishTankAPI.Interfaces;

public interface IFishTankService
{
    IEnumerable<FishTankDto> GetByOwner(string owner);
    FishTankDto? GetById(string id);
    IEnumerable<FeedingRowDto> GetFeedingByOwner(string owner);
    IEnumerable<HomeRowDto> GetHomeDataByOwner(string owner);
}
