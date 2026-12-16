using Microsoft.AspNetCore.Mvc;
using FishTankAPI.Data;
using FishTankAPI.Models;

namespace FishTankAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class FishTanksController : ControllerBase
{
    [HttpGet]
    public ActionResult<IEnumerable<FishTank>> GetByUser([FromQuery] string owner)
    {
        var tanks = FishTankData.Tanks.Where(t => t.Owner == owner).ToList();
        return Ok(tanks);
    }

    [HttpGet("{id}")]
    public ActionResult<FishTank> GetById(string id)
    {
        var tank = FishTankData.Tanks.FirstOrDefault(t => t.Id == id);
        return tank is null ? NotFound() : Ok(tank);
    }
}
