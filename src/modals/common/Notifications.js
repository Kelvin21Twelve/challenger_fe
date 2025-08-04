"use client";

import { Button, Modal, Alert } from "antd";
import { useEffect, useState, useContext } from "react";

import { ModelContext, ACTIONS } from "@/contexts/ModelContexts";

import { useNotifications } from "@/queries";

export default function Notifications({ open, onClose }) {
  const { data } = useNotifications();
  const { notifications = [], isExpired = false } = data || {};

  const [isAllClear, setIsAllClear] = useState(false);

  const [, dispatch] = useContext(ModelContext);

  const handleClose = () => onClose();
  const handleClearAll = () => {
    setIsAllClear((prev) => !prev);
    dispatch({
      type: ACTIONS.setNotificationsCount,
      payload: 0,
    });
  };

  useEffect(() => {
    if (notifications) {
      const length1 = notifications?.length || 0;

      dispatch({
        type: ACTIONS.setNotificationsCount,
        payload: length1 + (isExpired ? 1 : 0),
      });
    }
  }, [data, dispatch, isExpired, notifications]);

  return (
    <Modal
      title={
        <div className="inline-flex gap-4">
          <div>Notifications</div>
          {!isAllClear && (
            <Button
              size="small"
              type="primary"
              onClick={handleClearAll}
              className="!h-auto !leading-none !text-sm"
            >
              Clear All
            </Button>
          )}
        </div>
      }
      footer={[
        <Button key="search" type="primary" danger onClick={handleClose}>
          Close
        </Button>,
      ]}
      open={open}
      onCancel={handleClose}
    >
      <div className="flex flex-col gap-3">
        {isExpired && !isAllClear && (
          <Alert
            type="info"
            message={
              <div>
                Info! <span className="font-semibold">Renew</span>. Your Visa,
                Its about to Expire.
              </div>
            }
          />
        )}

        {!isAllClear &&
          notifications.map(({ item_code, item_name }) => (
            <Alert
              key={item_code}
              type="info"
              message={
                <div>
                  Info! <span className="font-semibold">Add</span> Your Spare
                  parts {item_name}, HUB min limit is reached.
                </div>
              }
            />
          ))}

        {isAllClear && "No notifications available at the moment."}
      </div>
    </Modal>
  );
}
