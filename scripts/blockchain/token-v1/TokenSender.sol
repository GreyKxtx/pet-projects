// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract Sender {
    IERC20 private _token;

    constructor(address token_){
        _token = IERC20(token_);
    }

    function getApprove() public view returns(uint approve){
        approve = _token.allowance(msg.sender, address(this));
    }

    function transferToken(address _to, uint _amount) external {
        require(getApprove() >= _amount, "Not approved");
        _token.transferFrom(msg.sender, _to, _amount);
    }

}
