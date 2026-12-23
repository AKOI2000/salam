import Link from "next/link";
import {
  MdKeyboardArrowRight,
  MdOutlinePeopleAlt,
} from "react-icons/md";
import { FaChartLine, FaRegFolderOpen } from "react-icons/fa6";
import QuickActionClient from "./QuickActionClient";

async function QuickActions() {
  return (
    <div className="quick_actions">
      <div className="quick_actions__header">
        <span className="quick_actions__badge">Studio Shortcuts</span>
        <h4>Keep your portfolio moving</h4>
        <p>Jump straight into publishing, traffic insights, or client inquiries.</p>
      </div>

      <div className="actions">
        <Link href="/admin/projects" className="action">
          <div className="action_group">
            <span className="action_icon updated">
              <FaRegFolderOpen />
            </span>
            <div className="action_text">
              <p className="action_text-main">All Projects</p>
              <p className="action_text-sub">Edit case studies &amp; blocks</p>
            </div>
          </div>
          <span className="action_btn">
            <MdKeyboardArrowRight />
          </span>
        </Link>

        <Link href="/admin/analytics" className="action">
          <div className="action_group">
            <span className="action_icon created">
              <FaChartLine />
            </span>
            <div className="action_text">
              <p className="action_text-main">View Analytics</p>
              <p className="action_text-sub">Visitors, countries &amp; top pages</p>
            </div>
          </div>
          <span className="action_btn">
            <MdKeyboardArrowRight />
          </span>
        </Link>

        <Link href="/admin/leads" className="action">
          <div className="action_group">
            <span className="action_icon deleted">
              <MdOutlinePeopleAlt />
            </span>
            <div className="action_text">
              <p className="action_text-main">Manage Leads</p>
              <p className="action_text-sub">Review &amp; follow up inquiries</p>
            </div>
          </div>
          <span className="action_btn">
            <MdKeyboardArrowRight />
          </span>
        </Link>
      </div>

      <QuickActionClient />
    </div>
  );
}

export default QuickActions;
