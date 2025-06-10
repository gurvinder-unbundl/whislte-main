import React, { useEffect, useState} from 'react';
import ApplyPopup from './ApplyPopup.js';
import { Link } from 'react-router-dom'
import moment from 'moment';
import { useConfig } from '../ConfigContext.js';

// function DetailsPopup React.memo(({ isOpen, onClose,jobData }) {
const DetailsPopup = React.memo(({ isOpen, onClose, jobData ,jobList,heading1,subHeading1,heading2,subHeading2}) => {
    const [loading, setLoading] = useState(true);
    const [isApplyOpen, setIsApplyOpen] = useState(false);
    const { configData } = useConfig();

    useEffect(() => {

        if (isOpen) {
            document.body.classList.add('modal-open');
        }
    }, [isOpen])

    if (!isOpen) return null;

    const closePopup = () => {
        onClose()
        document.body.classList.remove('modal-open');
    };

    return (
        <>
            <div className="popup_call">
                <div className="ct2">
                    <div className="cl" onClick={closePopup}><img src="/images/frm_close.svg" alt="img"/></div>
                    <div className="con1">{jobData.job_title}</div>
                    <div className="con2">{jobData.location_names}</div>
                    <div className="con3">Job Description</div>
                    <div className="btext">
                        <h1 dangerouslySetInnerHTML={{ __html: heading2 }}/>
                        <div dangerouslySetInnerHTML={{ __html: subHeading2}} />
                        <h1>Position Overview:</h1>
                        <p>{jobData.position_overview}</p>
                        <h1>Responsibilities:</h1>
                        <div dangerouslySetInnerHTML={{ __html: jobData.responsibilities }} />
                        <h1>Qualifications</h1>
                        <div dangerouslySetInnerHTML={{ __html: jobData.qualifications }} />
                        <h1 dangerouslySetInnerHTML={{ __html: heading1 }}/>
                        <div dangerouslySetInnerHTML={{ __html: subHeading1}} />
                        <div></div>
                        <Link onClick={() => setIsApplyOpen(true)} className="btn_1">Apply Now</Link>
                        <div className="t1">Job Info</div>
                        <div className="cr_tbl">
                            <div className="t">Job Identification</div>
                            <div className="t">{jobData.job_identification}</div>
                            <div className="t">Posting Date</div>
                            <div className="t">{moment(jobData.posted_date).format('DD/MM/YYYY')}</div>
                            <div className="t">Apply Before  </div>
                            <div className="t">{moment(jobData.expiry_date).format('DD/MM/YYYY')}</div>
                            <div className="t">Job Schedule</div>
                            <div className="t">{jobData.type}</div>
                            <div className="t">Location</div>
                            <div className="t">{jobData.location_names}</div>
                        </div>
                        <div className="t2">Similar Jobs</div>
                        <div className="pgCareer">
                            <div className="sec1">
                                <div className="rt">
                                    {jobList.filter(job => job.skill_type === jobData.skill_type && job.id !== jobData.id).map(filteredJob => {
                                        return (
                                            <div className="bx" key={filteredJob.id}>
                                                <div className="t1">{filteredJob.job_title}</div>
                                                <div className="t2">
                                                    <div className="lc">{filteredJob.location_names}</div>
                                                    <div className="dt">Posted on {moment(filteredJob.posted_date).format('DD-MM-YYYY')}</div>
                                                </div>
                                                <div className="t3">{filteredJob.description}</div>
                                                <Link onClick={() => setIsApplyOpen(true)} className="btn_1">Apply Now</Link>
                                            </div>
                                        );
                                    })}

                                </div>
                            </div>
                        </div>


                    </div>
                </div>
            </div>

            <ApplyPopup isOpen={isApplyOpen} onClose={() => setIsApplyOpen(false)} jobData={jobData} />
        </>
    );
})
export default DetailsPopup;