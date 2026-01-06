using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace HRMS_Frontend.Controllers
{
    public class LeaveController : Controller
    {
        // GET: Leave
        public ActionResult CasualLeaves()
        {
            return View();
        }
        public ActionResult SickLeaves()
        {
            return View();
        }
        public ActionResult AnnualLeaves()
        {
            return View();
        }
        public ActionResult PendingLeaves()
        {
            return View();
        }
        public ActionResult ViewLeaveDetails()
        {
            return View();
        }
    }
}