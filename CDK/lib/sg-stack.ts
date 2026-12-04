import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as ec2 from 'aws-cdk-lib/aws-ec2';

export class SgCdkProjectStack extends cdk.Stack {
  public readonly vpc: ec2.Vpc;
  constructor(scope: Construct, id: string, props: cdk.StackProps) {
    super(scope, id, props);

    // SECURITY GROUP FOR EC2 INSTANCES
    const ec2SecurityGroup = new ec2.SecurityGroup(this, 'MyEC2Security Group', {
      vpc: props.vpc,
      allowAllOutbound: true,
    });

    // SECURITY GROUP FOR RDS INSTANCES
    const rdsSecurityGroup = new ec2.SecurityGroup(this, 'MyRDSSecurityGroup', {
      vpc: props.vpc,
      allowAllOutbound: true,
    });
  }
}