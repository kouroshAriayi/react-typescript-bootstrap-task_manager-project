import React from "react";

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({
    isOpen,
    onClose,
    title,
    children,
}) => {
    if (!isOpen) return null;

    return (
        <div className="modal fade show d-block">
            <div className="modal-backdrop opacity-100 fade show">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content bg-light">
                        {
                            title && (
                                <div className="modal-header">
                                    <h5 className="modal-title">{title}</h5>
                                    <button className="btn-close" onClick={onClose} />
                                </div>
                            )
                        }

                        <div className="modal-body">{children}</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Modal;