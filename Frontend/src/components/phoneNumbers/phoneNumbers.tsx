import { PhoneIcon } from "@heroicons/react/24/outline";
import { Fab, Typography, MenuList, MenuItem, ListItemIcon, ListItemText, Divider, Popover } from "@mui/material";
import React, { useState } from "react";

export default function FloatingPhone(){
    const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? 'simple-popover' : undefined;
    return(
        <>
        <Fab
          aria-describedby={id} onClick={handleClick}
          style={{
            margin: 0,
            top: 'auto',
            right: 110,
            bottom: 32,
            left: 'auto',
            position: 'fixed',
            height: '60px',
            width: '60px',
            backgroundColor:'#ffd100'
          }}
          // className='bg-tertiaryColor hover:bg-primaryColor ease-in-out'
          // color="secondary"
          aria-label="edit">
          <PhoneIcon width={30} height={30} />
        </Fab>
        <Popover
          id={id}
          open={open}
          anchorEl={anchorEl}
          onClose={handleClose}
          anchorOrigin={{
            vertical: 'top',
            horizontal: 'left',
          }}
          transformOrigin={{
            vertical: 'bottom',
            horizontal: 'right',
          }}
        >
          <Typography sx={{ p: 2 }} width={400}>
            <MenuList>
              <MenuItem>
                <ListItemIcon>
                  <PhoneIcon width={20} />
                </ListItemIcon>
                <ListItemText>+880 1331 065 636</ListItemText>
                <Typography variant="body2" color="text.secondary">
                IELTS & PTE
                </Typography>
              </MenuItem>
              <MenuItem>
                <ListItemIcon>
                  <PhoneIcon width={20} />
                </ListItemIcon>
                <ListItemText>+4477 40 599 577</ListItemText>
                <Typography variant="body2" color="text.secondary">
                  Consultant - UK
                </Typography>
              </MenuItem>
              <MenuItem>
                <ListItemIcon>
                  <PhoneIcon width={20} />
                </ListItemIcon>
                <ListItemText>+880 1620 353 926</ListItemText>
                <Typography variant="body2" color="text.secondary">
                  Consultant - BD
                </Typography>
              </MenuItem>
              <MenuItem>
                <ListItemIcon>
                  <PhoneIcon width={20} />
                </ListItemIcon>
                <ListItemText>+880 1816 824 418</ListItemText>
                <Typography variant="body2" color="text.secondary">
                Consultant - BD
                </Typography>
              </MenuItem>
              <MenuItem>
                <ListItemIcon>
                  <PhoneIcon width={20} />
                </ListItemIcon>
                <ListItemText>+880 1879 564 559</ListItemText>
                <Typography variant="body2" color="text.secondary">
                Consultant - BD
                </Typography>
              </MenuItem>
              <MenuItem>
                <ListItemIcon>
                  <PhoneIcon width={20} />
                </ListItemIcon>
                <ListItemText>+880 1831 484 009</ListItemText>
                <Typography variant="body2" color="text.secondary">
                Consultant - BD
                </Typography>
              </MenuItem>
              <Divider />
            </MenuList>
          </Typography>
        </Popover>
        </>
    )
}