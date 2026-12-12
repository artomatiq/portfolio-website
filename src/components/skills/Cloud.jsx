import React from "react";

const Cloud = () => {
    return (
        <div className="skills__content skills__cloud">
            <h3 className="skills__title">Cloud (AWS)</h3>

            <div className="skills__box cloud">
                <div className="skills__group">
                    <div className="skills__data">
                        <i className="bx bx-badge-check"></i>
                        <div className="skills__pair">
                            <h3 className="skills__name">Lambda & API Gateway</h3>
                        </div>
                    </div>

                    <div className="skills__data">
                        <i className="bx bx-badge-check"></i>
                        <div className="skills__pair">
                            <h3 className="skills__name">DynamoDB & S3</h3>
                        </div>
                    </div>

                    <div className="skills__data">
                        <i className="bx bx-badge-check"></i>
                        <div className="skills__pair">
                            <h3 className="skills__name">SQS, SES & EventBridge</h3>
                        </div>
                    </div>

                    <div className="skills__data">
                        <i className="bx bx-badge-check"></i>
                        <div className="skills__pair">
                            <h3 className="skills__name">EC2 & IAM</h3>
                        </div>
                    </div>

                    <div className="skills__data">
                        <i className="bx bx-badge-check"></i>
                        <div className="skills__pair">
                            <h3 className="skills__name">Secrets Manager & SSM</h3>
                        </div>
                    </div>

                    <div className="skills__data">
                        <i className="bx bx-badge-check"></i>
                        <div className="skills__pair">
                            <h3 className="skills__name">AWS SAM & Terraform</h3>
                        </div>
                    </div>

                    <div className="skills__data">
                        <i className="bx bx-badge-check"></i>
                        <div className="skills__pair">
                            <h3 className="skills__name">Event-Driven Architecture</h3>
                        </div>
                    </div>

                    <div className="skills__data">
                        <i className="bx bx-badge-check"></i>
                        <div className="skills__pair">
                            <h3 className="skills__name">Idempotency & Dead-Letter Retries</h3>
                        </div>
                    </div>
                </div>
            </div>

            <a className="aws-badge" href="https://www.credly.com/badges/16c45074-a25c-4d98-a383-26dc5efa28a1" target="_blank" rel="noreferrer">
                <img src="https://images.credly.com/size/680x680/images/0e284c3f-5164-4b21-8660-0d84737941bc/image.png" alt="AWS Certification Badge" width="150" />
            </a>
        </div>
    );
}
export default Cloud;