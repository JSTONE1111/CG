import AppBar from "@mui/material/AppBar";
import Button from "@mui/material/Button";
import CssBaseline from "@mui/material/CssBaseline";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import useScrollTrigger from "@mui/material/useScrollTrigger";
import React from "react";
import { ReactComponent as ShareIcon } from "./share.svg";

interface Props {
	children: React.ReactElement;
}

function ElevationScroll(props: Props) {
	const { children } = props;
	// Note that you normally won't need to set the window ref as useScrollTrigger
	// will default to window.
	// This is only being set here because the demo is in an iframe.
	const trigger = useScrollTrigger({
		disableHysteresis: true,
		threshold: 0,
		target: undefined,
	});

	return React.cloneElement(children, {
		elevation: trigger ? 4 : 0,
	});
}

export default function ElevateAppBar(props: Props) {
	return (
		<React.Fragment>
			<CssBaseline />
			<ElevationScroll {...props}>
				<AppBar>
					<Toolbar>
						<div
							style={{
								display: "grid",
								gridTemplateColumns: "1fr 1fr",
								width: "100%",
								gridGap: "2rem",
							}}>
							<div
								style={{
									display: "grid",
									gridColumn: "1",
									gridTemplateColumns: "1fr 1fr",
								}}>
								<div
									style={{
										justifySelf: "start",
										cursor: "pointer",
									}}>
									<Typography variant="h6" component="div">
										COMMON GOOD
									</Typography>
								</div>
								<div
									style={{
										justifySelf: "end",
										alignSelf: "center",
										cursor: "pointer",
									}}>
									<Typography
										variant="subtitle1"
										component="div">
										INITIATE CG
									</Typography>
								</div>
							</div>
							<div
								style={{
									display: "grid",
									gridColumn: "2",
									gridTemplateColumns: "1fr 1fr",
								}}>
								<div
									style={{
										alignSelf: "center",
										justifySelf: "start",
										cursor: "pointer",
									}}>
									<Typography
										variant="subtitle1"
										component="div">
										HOW IT WORKS
									</Typography>
								</div>
								<div style={{ justifySelf: "end" }}>
									<Button variant="contained">
										Connect Your Wallet{" "}
									</Button>
								</div>
							</div>
						</div>
					</Toolbar>
					<Toolbar>
						<div
							style={{
								display: "grid",
								paddingTop: "36px",
								padding: "24px",
								gridGap: "1.2em",
								width: "100%",
								gridTemplateColumns: "0.7fr 0.3fr",
							}}>
							<div>
								<Typography variant="h4" component="div">
									Connect Dhoker Jhara(India) To Running Water
								</Typography>
								<Typography variant="h6" component="div">
									Initiator: Satoshi Nakamoto
								</Typography>
								<Typography variant="h6" component="div">
									Raising Stage: 10000/20000 USDT
								</Typography>
							</div>
							<div
								style={{
									alignSelf: "center",
									display: "grid",
									gridGap: "1.2em",

									gridTemplateColumns: "1fr 1fr",
								}}>
								<div>
									<ShareIcon /> Share
								</div>
								<div>
									<ShareIcon /> <span>Subscribe</span>
								</div>
								<div style={{gridColumn: "1/3", justifySelf: "center"}}>
									<Button variant="contained">
										Signup As Executor
									</Button>
								</div>
								<div style={{gridColumn: "1/3", justifySelf: "center"}}>
									<Button variant="contained">
										Pledge To This Project
									</Button>
								</div>
							</div>
						</div>
					</Toolbar>
				</AppBar>
			</ElevationScroll>
			<Toolbar />
			{/* <Container>
        <Box sx={{ my: 2 }}>
          {[...new Array(12)]
            .map(
              () => `Cras mattis consectetur purus sit amet fermentum.
Cras justo odio, dapibus ac facilisis in, egestas eget quam.
Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
Praesent commodo cursus magna, vel scelerisque nisl consectetur et.`,
            )
            .join('\n')}
        </Box>
      </Container> */}
		</React.Fragment>
	);
}
